"""Build the game, then run every test*.py. Exits non-zero if any of them fails."""
import subprocess
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
subprocess.run([sys.executable, 'build.py'], cwd=here, check=True)
failed = []
for test in sorted(here.glob('test*.py')):
    print('==', test.name, flush=True)
    try:
        passed = subprocess.run([sys.executable, test.name], cwd=here, timeout=600).returncode == 0
    except subprocess.TimeoutExpired:
        print('timed out', flush=True)
        passed = False
    if not passed:
        failed.append(test.name)
print('FAILED: ' + ', '.join(failed) if failed else 'All tests passed.')
sys.exit(1 if failed else 0)
