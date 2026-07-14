/* Million Coders — in-browser Python judge using Pyodide (loaded from CDN on demand).
   Needs internet the first time; later loads come from the browser cache.
   When a real backend exists, this module is what a Judge0 API call replaces. */

var MCJudge = (function () {
  var pyodide = null;
  var loading = null;

  function load(onStatus) {
    if (pyodide) return Promise.resolve(pyodide);
    if (loading) return loading;
    onStatus && onStatus('loading-engine');
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
      s.onload = function () {
        loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' })
          .then(function (py) { pyodide = py; resolve(py); })
          .catch(reject);
      };
      s.onerror = function () { reject(new Error('offline')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  /* Run user code with the given stdin. Resolves {out, err}. */
  function runOnce(py, code, stdin) {
    py.globals.set('_mc_code', code);
    py.globals.set('_mc_stdin', stdin || '');
    var harness =
      'import sys, io, traceback\n' +
      'sys.stdin = io.StringIO(_mc_stdin)\n' +
      '_mc_out = io.StringIO()\n' +
      '_mc_real = sys.stdout\n' +
      'sys.stdout = _mc_out\n' +
      '_mc_err = None\n' +
      'try:\n' +
      '    exec(compile(_mc_code, "main.py", "exec"), {})\n' +
      'except BaseException:\n' +
      '    _mc_err = traceback.format_exc(limit=2)\n' +
      'finally:\n' +
      '    sys.stdout = _mc_real\n' +
      '(_mc_out.getvalue(), _mc_err)\n';
    var res = py.runPython(harness);
    var out = res.get(0), err = res.get(1);
    res.destroy();
    return { out: out, err: err };
  }

  function normalize(s) {
    return String(s == null ? '' : s)
      .replace(/\r\n/g, '\n')
      .split('\n').map(function (l) { return l.replace(/\s+$/, ''); })
      .join('\n').replace(/\n+$/, '');
  }

  /* run(code, stdin) -> Promise<{out, err}> */
  function run(code, stdin, onStatus) {
    return load(onStatus).then(function (py) {
      onStatus && onStatus('running');
      return runOnce(py, code, stdin);
    });
  }

  /* judge(code, tests) -> Promise<{passed, total, firstFail:{index, input, expected, got, err} | null}> */
  function judge(code, tests, onStatus) {
    return load(onStatus).then(function (py) {
      onStatus && onStatus('running');
      var passed = 0, firstFail = null;
      for (var i = 0; i < tests.length; i++) {
        var r = runOnce(py, code, tests[i].i);
        var ok = !r.err && normalize(r.out) === normalize(tests[i].o);
        if (ok) passed++;
        else if (!firstFail) firstFail = { index: i + 1, input: tests[i].i, expected: tests[i].o, got: r.out, err: r.err };
      }
      return { passed: passed, total: tests.length, firstFail: firstFail };
    });
  }

  return { run: run, judge: judge, normalize: normalize };
})();
