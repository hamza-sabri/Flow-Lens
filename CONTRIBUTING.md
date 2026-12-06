# Contributing

Issues and pull requests are welcome.

## Before opening a pull request

1. Build both examples with no errors or warnings:

   ```bash
   python3 flow-lens/scripts/build_lens.py --spec flow-lens/examples/demo-spec.json --src flow-lens/examples/demo-src --template flow-lens/assets/template.html --out /tmp/demo.html --strict
   python3 flow-lens/scripts/build_lens.py --spec flow-lens/examples/minimal-spec.json --src flow-lens/examples/demo-src --template flow-lens/assets/template.html --out /tmp/min.html --strict
   ```

2. Check the demo and look at every screenshot:

   ```bash
   python3 flow-lens/scripts/check_lens.py /tmp/demo.html /tmp/shots wh a-ingest api
   ```

3. If you change the spec format, update [`flow-lens/references/spec-schema.md`](flow-lens/references/spec-schema.md) and the examples in the same pull request.
4. Keep examples free of real company code, data and names.
5. Add a line to [`CHANGELOG.md`](CHANGELOG.md).
