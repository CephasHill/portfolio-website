from pathlib import Path
import shutil
import re

def rename_and_consolidate_files(sp: Path, tp: Path, dry_run=True, shots=None):
    if not sp.exists():
        return "Error: Source path does not exist."
    if not tp.exists():
        if not tp.parent.exists():
            return "Error: Destination path does not exist."
        Path.mkdir(tp)

    dirs = sorted([x for x in sp.iterdir() if x.is_dir()])

    if not dirs:
        print("Error: dirs is empty.")
        return

    for dir in dirs:
        if shots and dir.name not in shots:
            continue
        if dir.name.isdecimal():
            number = dir.name
            highest_version = 0
            file_to_copy = None

            for mov in [x for x in dir.glob("*.mov") if x.is_file()]:
                name = mov.stem.replace("_artistA", "").replace("FirstLooks", "").replace("_wip", "")
                version = extract_version_number(name)

                if int(version) >= int(highest_version):
                    highest_version = version
                    file_to_copy = mov

            if highest_version == 0:
                highest_version = 1

            if file_to_copy:
                new_name = f"sb_{str(number)}.mov"
                if dry_run:
                    print(f"[DRY RUN] Would copy:\n  From: {file_to_copy}\n  To:   {tp / new_name}\n")
                else:
                    shutil.copy2(file_to_copy, tp / new_name)
                    print(f"Copied {new_name}.")

def extract_version_number(s: str) -> str:
    match = re.search(r'v(\d+)$', s, re.IGNORECASE)

    if match:
        return int(match.group(1))
    
    # print(f"Error: No match on {s}.")
    return 0

if __name__ == "__main__":
    source = Path('/mnt/studio/projects/show_vfx/nuke_renders')
    target = Path('/mnt/studio/projects/show_vfx/consolidated')
    rename_and_consolidate_files(source, target, shots=
                                 ['0930'],
                                 dry_run=False)