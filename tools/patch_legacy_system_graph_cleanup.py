from pathlib import Path

scanner = Path("tools/zpe_stale_route_scan.py")
cleanup = Path("tools/zpe_stale_route_cleanup.py")

scanner_text = scanner.read_text(encoding="utf-8")

if 'system-graph/ZPE-[A-Za-z0-9_-]+\\\\.md' not in scanner_text:
    scanner_text = scanner_text.replace(
        'r"|app/ZPE-[A-Za-z0-9_-]+\\\\.md"\n    r")"',
        'r"|app/ZPE-[A-Za-z0-9_-]+\\\\.md"\n'
        '    r"|system-graph/ZPE-[A-Za-z0-9_-]+\\\\.md"\n'
        '    r")"',
    )

if '"old system-graph path",' not in scanner_text:
    scanner_text = scanner_text.replace(
        '    "old-path",\n)',
        '    "old-path",\n'
        '    "old system-graph path",\n'
        '    "old source-family path",\n'
        ')',
    )

scanner_text = scanner_text.replace(
    '    if "ai-source/" in line:\n'
    '        return {\n'
    '            "classification": "SUSPICIOUS_OLD_SOURCE_CONTROL_PATH",\n'
    '            "severity": "REVIEW",\n'
    '            "reason": "Old ai-source path appears outside an approved historical context.",\n'
    '        }',
    '    if "ai-source/" in line or "system-graph/" in line:\n'
    '        return {\n'
    '            "classification": "SUSPICIOUS_OLD_SOURCE_CONTROL_PATH",\n'
    '            "severity": "REVIEW",\n'
    '            "reason": "Old source-family path appears outside an approved historical context.",\n'
    '        }',
)

scanner.write_text(scanner_text, encoding="utf-8")

cleanup_text = cleanup.read_text(encoding="utf-8")

cleanup_text = cleanup_text.replace(
    "old `app/ZPE-APP-*.md` references inside RELATED_DOCS",
    "legacy source path references inside RELATED_DOCS",
)

cleanup_text = cleanup_text.replace(
    "- only changes old `app/ZPE-APP-*.md` references inside RELATED_DOCS",
    "- only changes mapped legacy source path references inside RELATED_DOCS",
)

if '"system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md"' not in cleanup_text:
    cleanup_text = cleanup_text.replace(
        "OLD_TO_CURRENT_PATH = {\n",
        "OLD_TO_CURRENT_PATH = {\n"
        '    "system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md": "03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md",\n'
        '    "system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md": "03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md",\n',
    )

cleanup_text = cleanup_text.replace(
    'parser = argparse.ArgumentParser(description="Clean old app paths from active RELATED_DOCS blocks.")',
    'parser = argparse.ArgumentParser(description="Clean mapped legacy paths from active RELATED_DOCS blocks.")',
)

cleanup.write_text(cleanup_text, encoding="utf-8")

print("Patched stale route scanner and cleanup tool for legacy system-graph paths.")
