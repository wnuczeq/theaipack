"""Install local Codex skills using the original $Visualplus spelling."""

import argparse
from pathlib import Path
from tempfile import TemporaryDirectory


SKILL_NAMES = ("unslop", "visualplus")
SOURCE = Path(__file__).resolve().parent / "plugins" / "unslop-visualplus" / "skills"


def skill_files(name):
    source = SOURCE / name
    files = {
        path.relative_to(source): path.read_bytes()
        for path in source.rglob("*")
        if path.is_file()
    }
    if Path("SKILL.md") not in files:
        raise ValueError(f"Missing skill: {source}")
    entry = Path("SKILL.md")
    picker = Path("agents/openai.yaml")
    if name == "visualplus":
        files[entry] = files[entry].replace(b"name: visualplus\n", b"name: Visualplus\n", 1)
        files[entry] = files[entry].replace(b"name: visualplus\r\n", b"name: Visualplus\r\n", 1)
    files[picker] = (
        files[picker]
        .replace(b"$unslop-visualplus:unslop", b"$unslop")
        .replace(b"$unslop-visualplus:visualplus", b"$Visualplus")
    )
    return files


def install(project):
    project = project.expanduser().resolve(strict=True)
    if not project.is_dir():
        raise ValueError(f"Expected a project directory: {project}")

    root = project / ".agents" / "skills"
    if not root.resolve().is_relative_to(project):
        raise ValueError(f"Skill destination must be inside the project: {root}")

    to_install = []
    for name in SKILL_NAMES:
        target = root / name
        files = skill_files(name)
        if target.is_symlink():
            raise ValueError(f"Skill destination is a symbolic link: {target}")
        if not target.exists():
            to_install.append((target, files))
            continue
        if not target.is_dir() or any(
            not (target / path).is_file() or (target / path).read_bytes() != data
            for path, data in files.items()
        ):
            raise ValueError(f"Existing skill differs: {target}")
        print(f"Already installed: {target}")

    root.mkdir(parents=True, exist_ok=True)
    for target, files in to_install:
        with TemporaryDirectory(prefix=".visualplus-", dir=root.parent) as temporary:
            staged = Path(temporary) / target.name
            for path, data in files.items():
                output = staged / path
                output.parent.mkdir(parents=True, exist_ok=True)
                output.write_bytes(data)
            staged.rename(target)
        print(f"Installed: {target}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", type=Path, required=True)
    args = parser.parse_args()
    try:
        install(args.project)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")
