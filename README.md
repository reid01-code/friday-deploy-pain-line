# friday-deploy-pain-line

A single line about the special pain of deploying on a Friday, when "have a great weekend" stops being a wish and becomes a threat. Running the program validates the line against the hard 140-character cap (plus single-line, plain-ASCII, and no-overused-phrase checks), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, verifies the file byte for byte, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
