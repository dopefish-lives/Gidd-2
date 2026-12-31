.PHONY: build test check backup
build:
	python3 tools/game.py build
check: build
	python3 tests/integrity.py
test: check
	python3 tests/catalog.py
	python3 tests/browser.py
	python3 tests/cargo93.py
	python3 tests/map94.py
	python3 tests/survey95.py
	python3 tests/beds96.py
	python3 tests/coal97.py
	python3 tests/harvest98.py
	python3 tests/iron99.py
	python3 tests/shape100.py
	python3 tests/supplies101.py
	python3 tests/stacks102.py
	python3 tests/gallery103.py
	python3 tests/room104.py
	python3 tests/bell105.py
	python3 tests/rations106.py
	python3 tests/drowned107.py
	python3 tests/silver108.py
	python3 tests/dispatch109.py
	python3 tests/km110.py
	python3 tests/first111.py
	python3 tests/soundcheck112.py
	python3 tests/mixer112.py
	python3 tests/biomes113.py
	python3 tests/tour113.py
	python3 tests/town114.py
	python3 tests/ladders115.py
	python3 tests/fitting115.py
	python3 tests/routes116.py
	python3 tests/freight116.py
backup: test
	bash tools/backup.sh
