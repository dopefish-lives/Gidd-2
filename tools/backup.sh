#!/usr/bin/env bash
set -euo pipefail
if [[ -n $(git status --porcelain) ]]; then
  echo 'Commit project changes first. Only committed files enter backups.' >&2
  exit 1
fi
id=$(git rev-parse --short=12 HEAD)
mkdir -p backups
folder="$PWD/backups/$id"
mkdir "$folder"
version=$(cat VERSION)
name=Gidd-2-$version-$id
git archive --prefix=gidd/ --format=zip -o "$folder/$name-source.zip" HEAD
git bundle create "$folder/$name.bundle" --all
git bundle verify "$folder/$name.bundle"
cp "dist/Gidd-2-$version.html" "$folder/"
cp "dist/Gidd-2-$version-practice.json" "$folder/"
git archive --format=zip -o "$folder/Gidd-2-$version-soundtrack.zip" HEAD:src/assets/score
(cd "$folder" && sha256sum *.zip *.bundle *.html *.json > SHA256SUMS.txt)
python3 - "$folder" <<'PY'
import sys,tempfile,subprocess,zipfile
from pathlib import Path
folder=Path(sys.argv[1])
with tempfile.TemporaryDirectory() as work:
    with zipfile.ZipFile(next(folder.glob('*-source.zip'))) as z:
        z.extractall(work)
    score = Path(work)/'gidd/src/assets/score'
    with zipfile.ZipFile(next(folder.glob('*-soundtrack.zip'))) as tracks:
        assert sorted(tracks.namelist()) == sorted(p.name for p in score.glob('*.mp3'))
        for name in tracks.namelist():
            assert tracks.read(name) == (score/name).read_bytes(), name
        print('Soundtrack matches all', len(tracks.namelist()), 'game tracks.')
    subprocess.run(['git','clone','-q',next(folder.glob('*.bundle')),Path(work)/'clone'],check=True)
    for project in ['gidd','clone']:
        root=Path(work)/project
        subprocess.run(['make','check'],cwd=root,check=True)
        game=next(folder.glob('*.html'))
        assert (root/'dist'/game.name).read_bytes()==game.read_bytes()
print('Both restores reproduce the playable file.',folder)
PY
