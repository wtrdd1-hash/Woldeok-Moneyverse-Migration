#!/usr/bin/python3
"""Admission for the existing offline local-only candidate worker; no approval or quota changes."""
import pathlib

def admit(meminfo, pressure):
    try:
        available = int(next(x.split()[1] for x in meminfo.splitlines() if x.startswith('MemAvailable:')))
        rows = {line.split()[0]: float(next(x.split('=')[1] for x in line.split()[1:] if x.startswith('avg10='))) for line in pressure.splitlines() if line.strip()}
        return available >= 4 * 1024 * 1024 and 0 <= rows['some'] < 1.0 and 0 <= rows['full'] < 0.1
    except (ValueError, KeyError, IndexError, StopIteration):
        return False

def main():
    try:
        ok = admit(pathlib.Path('/proc/meminfo').read_text(), pathlib.Path('/proc/pressure/memory').read_text())
    except OSError:
        ok = False
    print('LOCAL_QWEN_ADMISSION_PASS' if ok else 'LOCAL_QWEN_WAIT_HOST_MEMORY', flush=True)
    return 0 if ok else 1

if __name__ == '__main__':
    raise SystemExit(main())
