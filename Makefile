.PHONY: build test check backup
build:
	python3 tools/game.py build
check: build
	python3 tests/integrity.py
test: check
	python3 tests/catalog.py
	python3 tests/browser.py
backup: test
	bash tools/backup.sh
