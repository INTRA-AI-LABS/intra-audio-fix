# INTRA AUDIO FIX

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25661100.svg)](https://doi.org/10.5281/zenodo.25661100)

**INTRA AI LAB — Research & Technology**

A lightweight Safari Web Extension addressing microphone
startup delays observed in ChatGPT.

## Overview

INTRA AUDIO FIX adjusts WebRTC audio capture constraints
by disabling echo cancellation while preserving other
requested audio settings.

The workaround was developed through experimental testing
of microphone capture behavior in Safari.

## Features

- Minimal intervention in WebRTC audio capture.
- Restricted to chatgpt.com.
- No additional network requests by the workaround.
- English and Polish application interface.
- Local execution.

## Documentation

- [Polish documentation](README.pl.md)
- [Research and experimental results](docs/RESEARCH.md)
- [Build instructions](docs/BUILD.md)
- [Changelog](CHANGELOG.md)
- [Security](SECURITY.md)

## Limitations

Disabling echo cancellation may increase acoustic echo
or affect recording quality. The workaround was tested
in a limited environment and is not guaranteed to resolve
all microphone-related issues.

This is an independent project, not affiliated with
Apple or OpenAI.

## Author

Norbert Snopek
INTRA AI LAB — Research & Technology

ORCID: https://orcid.org/0009-0002-5919-5802

## Citation

Please use the citation metadata in CITATION.cff.

Zenodo DOI: https://doi.org/10.5281/zenodo.25661100

## License

MIT License.
Copyright (c) 2026 Norbert Snopek.
