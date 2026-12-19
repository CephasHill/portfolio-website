export default {
  slug: 'studio-c-spiderman-vfx',
  title: 'Studio C: Spider-Man Sketch (VFX & Pipeline TD)',
  year: '2026',
  type: 'VFX / TD',
  category: 'VFX / Compositing / Pipeline TD',
  role: 'VFX Compositor, 3D Lead & Pipeline TD (BYUtv)',
  thumbnail: {
    src: '/projects/studio-c-spiderman/thumbnail.webp',
    alt: 'Studio C Spider-Man VFX compositing and 3D Green Goblin glider breakdown thumbnail.',
  },
  links: [
        { label: 'Watch Sketch', url: 'https://www.byutv.org/4e6a96a0-0ca6-4d17-9e7e-d0970086fadc/swiss-polka-demon-hunters?player-open=true&content-id=4e6a96a0-0ca6-4d17-9e7e-d0970086fadc&s=540&e=779&utm_source=byub&utm_medium=share&utm_campaign=share_2026&utm_content=clip' },
    { label: 'IMDb Credit', url: 'https://www.imdb.com/name/nm18870248/?ref_=ext_shr_lnk' },
    { label: 'BYUtv Pipeline Scripts (GitHub)', url: 'https://github.com/CephasHill/studioc-vfx-pipeline-scripting' },
  ],
  description: `Overview: Delivered VFX for a 100-shot Studio C Season 23 broadcast sketch, keying and compositing 50+ shots with footage integration, explosions, and set extensions. The production earned my first IMDb credit.

Compositing & 3D Integration: Led 3D production in Blender, retexturing and integrating a Green Goblin glider. Built a custom foot-driven rig to create dynamic tilt and movement that matched the performance.

Pipeline Automation: Wrote Python tools to parse Nuke .nk scripts as text for headless Deadline batch submission. Automation detects the highest version, validates FINAL_WRITE nodes, skips incompatible Nuke 16 scripts, and submits QuickTime renders as single chunks. A companion script consolidates each shot’s latest versioned .mov renders for Premiere QC.

Production Tracking: Upgraded the 100-shot master tracking sheet with automated progress tracking and QC workflows used by a 10+ person team.`,
  tools: ['Nuke', 'Python', 'Deadline', 'Blender', 'Premiere Pro'],
  media: [
    {
      type: 'video',
      src: '/projects/studio-c-spiderman/Goblinbreakdown_webOptimized.mp4',
      alt: 'Green Goblin glider 3D integration and compositing breakdown.',
      caption: '3D Green Goblin glider integration, custom foot-driven rig, and Nuke compositing breakdown.',
    },
    {
      type: 'video',
      src: '/projects/studio-c-spiderman/Keyingbreakdown_webOptimized.mp4',
      alt: 'Green screen keying and set extension compositing breakdown.',
      caption: 'Multi-pass keying, clean plating, and environment integration across broadcast shots.',
    },
        {
            type: 'embed',
            src: 'https://www.byutv.org/embeddedPlayer/?content-id=4e6a96a0-0ca6-4d17-9e7e-d0970086fadc&s=540&e=779&utm_source=byub&utm_medium=embed&utm_campaign=share_2026&utm_content=clip',
            alt: 'Studio C Season 23 Spider-Man sketch on BYUtv.',
            caption: 'Watch the Spider-Man sketch from Studio C Season 23.',
            sectionTitle: 'Full Sketch',
            sectionLabel: 'STUDIO C / SEASON 23',
            sectionNote: 'Full episode on BYUtv',
        },
  ],
  codeSnippets: [
    {
      filename: 'batch_render.py',
      language: 'python',
    summary: 'Scans sanitized Nuke script text, selects the highest shot version, validates FINAL_WRITE, skips incompatible Nuke 16 scripts, and submits one-chunk QuickTime jobs to Deadline.',
      repoUrl: 'https://github.com/CephasHill/studioc-vfx-pipeline-scripting',
    code: String.raw`import os
import re
import subprocess
import nuke

# --- CONFIGURATION ---
DRY_RUN = False 
FORCE_RENDER = True  # Set to True to override the file-existence check and render everything
TEST_SHOTS = []       # Add partial or exact shot names to test (e.g., ["0020", "sb_0040"]). Leave empty [] to process all.

root_directory = "/mnt/studio/projects/show_vfx/nuke_files"
deadline_cmd = "/Applications/Thinkbox/Deadline10/DeadlineCommand10.app/Contents/MacOS/DeadlineCommand10"

# --- FAILSAFES ---
if not os.path.exists(root_directory):
    raise Exception(f"CRITICAL ERROR: Root directory not found at {root_directory}")

if not DRY_RUN and not os.path.exists(deadline_cmd):
    raise Exception(f"CRITICAL ERROR: Deadline command not found at {deadline_cmd}")

mode_msg = "FORCE RENDERING ALL" if FORCE_RENDER else "SMART CHECKING EXISTING RENDERS"
test_msg = f" | TESTING {len(TEST_SHOTS)} SHOT(S)" if TEST_SHOTS else ""
print(f"--- STARTING BATCH RENDER SUBMISSION (DRY RUN: {DRY_RUN} | {mode_msg}{test_msg}) ---\n")

latest_scripts = {}
pattern = re.compile(r"^(.*?)_v(\d+)\.nk$", re.IGNORECASE)

print("Scanning directories for latest versions...")

# 1. Filter for only the highest versions
for dirpath, _, filenames in os.walk(root_directory):
    for filename in filenames:
        if filename.endswith(".nk"):
            match = pattern.match(filename)
            if match:
                shot_name = match.group(1)
                version_num = int(match.group(2))
                full_path = os.path.join(dirpath, filename)
                
                if shot_name not in latest_scripts or version_num > latest_scripts[shot_name]['version']:
                    latest_scripts[shot_name] = {
                        'path': full_path,
                        'version': version_num,
                        'filename': filename
                    }

print(f"Found {len(latest_scripts)} unique versioned shots. Preparing submissions...\n")

success_files = []
failed_deadline = []
error_files = []
skipped_writes = []
skipped_nuke16 = []
skipped_existing = []

# 2. Sort the shots, ignoring "sb_" or "sp_" prefixes
sorted_shots = sorted(
    latest_scripts.keys(), 
    key=lambda x: re.sub(r'^(sb_|sp_)', '', x, flags=re.IGNORECASE)
)

# --- TEST SHOT FILTER LOGIC ---
if TEST_SHOTS:
    filtered_shots = []
    for shot in sorted_shots:
        # Check if any string in TEST_SHOTS is inside the current shot name
        if any(test_name in shot for test_name in TEST_SHOTS):
            filtered_shots.append(shot)
    sorted_shots = filtered_shots
    print(f"Test mode active: Filtered list down to {len(sorted_shots)} matching shot(s).\n")
# ------------------------------

total_shots = len(sorted_shots)

if total_shots == 0:
    print("No shots to process. (Check your TEST_SHOTS naming or folder path).")
else:
    # 3. Initialize the Progress Bar
    task = nuke.ProgressTask("Submitting to Deadline")
    
    # 4. Process the sorted list
    for index, shot_name in enumerate(sorted_shots):
        if task.isCancelled():
            print("\n--- USER CANCELLED THE BATCH ---")
            break
            
        data = latest_scripts[shot_name]
        filepath = data['path']
        filename = data['filename']
        
        task.setMessage(f"Processing: {filename}")
        task.setProgress(int((float(index) / total_shots) * 100))
        
        try:
            with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                script_text = f.read()
            
            # Check for Nuke 16 to safely skip
            version_match = re.search(r'^version\s+(\d+)', script_text, re.MULTILINE)
            if version_match and int(version_match.group(1)) >= 16:
                skipped_nuke16.append(filename)
                continue
                
            # --- WRITE NODE & FILE EXTRACTION LOGIC ---
            write_splits = script_text.split('Write {')[1:]
            write_count = len(write_splits)
            has_final_write = bool(re.search(r'^\s*name\s+FINAL_WRITE\b', script_text, re.MULTILINE))
            
            target_write_node = None
            output_file = None
            
            if write_count == 0:
                skipped_writes.append((filename, "0 Writes"))
                continue
            elif write_count == 1:
                target_write_node = None 
                # Grab the file path from the only Write node block
                file_match = re.search(r'^\s*file\s+(.+)$', write_splits[0], re.MULTILINE)
                if file_match:
                    output_file = file_match.group(1).strip().strip("'").strip('"')
            elif write_count > 1:
                if has_final_write:
                    target_write_node = "FINAL_WRITE"
                    # Find the specific block with FINAL_WRITE to extract its file path
                    for chunk in write_splits:
                        if re.search(r'^\s*name\s+FINAL_WRITE\b', chunk, re.MULTILINE):
                            file_match = re.search(r'^\s*file\s+(.+)$', chunk, re.MULTILINE)
                            if file_match:
                                output_file = file_match.group(1).strip().strip("'").strip('"')
                            break
                else:
                    skipped_writes.append((filename, f"{write_count} Writes (No 'FINAL_WRITE' node found)"))
                    continue
            # ------------------------------------------
    
            # --- EXISTING FILE CHECK ---
            if output_file and not FORCE_RENDER:
                if os.path.exists(output_file):
                    skipped_existing.append(filename)
                    continue 
            # ---------------------------
                    
            # Extract Global Frame Range from Root node
            first_frame_match = re.search(r'first_frame\s+(\d+)', script_text)
            last_frame_match = re.search(r'last_frame\s+(\d+)', script_text)
            
            first_frame = int(first_frame_match.group(1)) if first_frame_match else 1
            last_frame = int(last_frame_match.group(1)) if last_frame_match else 100
            
            # --- THE QUICKTIME FIX ---
            total_frames = (last_frame - first_frame) + 1
            # -------------------------
            
            if DRY_RUN:
                node_msg = f" [Targeting: {target_write_node}]" if target_write_node else ""
                print(f"[DRY RUN] {filename} | Frames: {first_frame}-{last_frame}{node_msg}")
                success_files.append(filename)
                continue 
                
            # Setup Deadline Job Info
            job_info = "/tmp/job_info.txt"
            with open(job_info, "w") as f:
                f.write(f"Name={filename} - Batch Render\n")
                f.write("Plugin=Nuke\n")
                f.write(f"Frames={first_frame}-{last_frame}\n")
                f.write(f"ChunkSize={total_frames}\n") # <-- Forces Deadline to render it all at once
                
            # Setup Deadline Plugin Info
            plugin_info = "/tmp/plugin_info.txt"
            with open(plugin_info, "w") as f:
                f.write(f"SceneFile={filepath}\n")
                f.write("Version=15.0\n") 
                f.write("BatchMode=True\n")
                if target_write_node:
                    f.write(f"WriteNode0={target_write_node}\n")
                
            # Submit to Deadline
            result = subprocess.run([deadline_cmd, job_info, plugin_info], capture_output=True, text=True)
            
            if result.returncode == 0:
                print(f"[SUCCESS] {filename} (Frames: {first_frame}-{last_frame})")
                success_files.append(filename)
            else:
                print(f"[DEADLINE ERROR] Failed to submit {filename}")
                failed_deadline.append((filename, result.stderr or result.stdout))
                
        except Exception as e:
            error_files.append((filename, str(e)))
    
    # 5. Clean up
    del task
    
    # 6. Print Summary
    print("\n--- BATCH SUMMARY ---")
    print(f"Successfully submitted: {len(success_files)} shots.")
    
    if skipped_existing:
        print(f"\n[ALREADY RENDERED] {len(skipped_existing)} files skipped because their output .mov already exists:")
        for f in skipped_existing:
            print(f" - {f}")
    
    if skipped_writes:
        print(f"\n[FLAGGED] {len(skipped_writes)} files skipped due to Write node count:")
        for f, reason in skipped_writes:
            print(f" - {f} ({reason})")
            
    if skipped_nuke16:
        print(f"\n[SKIPPED] {len(skipped_nuke16)} Nuke 16 files safely ignored.")
    
    if failed_deadline:
        print(f"\n[DEADLINE ERRORS] {len(failed_deadline)} files failed submission:")
        for f, error_msg in failed_deadline:
            print(f" - {f}")
    
    if error_files:
        print(f"\n[SCRIPT ERRORS] {len(error_files)} files failed to parse:")
        for f, err in error_files:
            print(f" - {f}: {err}")`,
    },
    {
      filename: 'consolidate_files.py',
      language: 'python',
      summary: 'Finds the latest versioned .mov per shot and copies it into a clean Premiere QC folder while preserving shot names.',
      repoUrl: '',
    code: String.raw`from pathlib import Path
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
                                 dry_run=False)`,
    },
  ],
  credits: [
    { label: 'Production', name: 'Studio C (Season 23) / BYUtv' },
  ],
  published: true,
  featured: true,
}