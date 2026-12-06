# Privacy and security

A lens embeds real source code and real numbers. Treat it like the code itself.

- **Share privately.** Publish a lens only to people allowed to read that code. Put it at a public link only if the code is already public.
- **No secrets.** The build scans every cited line and stops on likely keys, tokens, passwords and connection strings (see [CLI reference](cli.md#secret-detection)). Cut such lines out of the cited range.
- **Only files you meant.** The build refuses paths that leave the `--src` folder.
- **Nothing is sent anywhere.** The page is a single file with the data inside it. Its only outside requests are for web fonts (see [customizing](customizing.md#fonts) to remove them). It stores one setting, Fit to screen on or off, in the browser's local storage.
- **Numbers are cited, not invented.** The method takes numbers from existing measurements and says where they came from. It asks before running anything expensive, and leaves a number empty when it wasn't measured.
