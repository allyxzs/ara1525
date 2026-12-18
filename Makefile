.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1525 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1525 demo
grafico:
	./bin/ara1525 grafico > assets/grafico.svg
serve:
	./bin/ara1525 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1525 grafico > /tmp/ara1525-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1525-grafico-check.svg
	./bin/ara1525 demo > /dev/null
	./bin/ara1525 estimate exemplo/familia.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
