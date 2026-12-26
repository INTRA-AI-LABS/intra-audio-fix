# Build instructions

## Requirements

- macOS.
- Compatible Xcode installation.
- Safari with Web Extension support.
- Apple development signing configuration.

## Build

1. Clone the GitHub repository.
2. Open INTRA AUDIO FIX.xcodeproj in Xcode.
3. Configure Signing & Capabilities for both targets
   using your own Apple development team.
4. Select the macOS application scheme.
5. Build and run the application.
6. Enable the extension in Safari Settings > Extensions.

The original development environment used Xcode 27.3.

The original local build was signed with an Apple
Development certificate. Public distribution,
Developer ID signing and notarization have not yet
been validated.

No private signing credentials are distributed.
