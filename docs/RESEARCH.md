# Experimental investigation

Author: Norbert Snopek
Organization: INTRA AI LAB
ORCID: https://orcid.org/0009-0002-5919-5802

## Research question

Can adjustment of WebRTC audio capture constraints
mitigate the loss of initial speech observed during
ChatGPT dictation in Safari?

## Test environment

- Apple Mac mini M4.
- macOS 27.0.1.
- Safari 27.0.1.
- ChatGPT web application.

## Observations

Intermittent microphone startup delays resulted in
the loss of initial spoken words.

Independent browser tests showed that getUserMedia
could resolve quickly while initial recorded audio
or detectable speech appeared later.

## Experimental variables

- AEC: echoCancellation.
- NS: noiseSuppression.
- AGC: autoGainControl.

## Qualitative results

| AEC | NS | AGC | Initial speech |
|---|---|---|---|
| Off | Off | Off | Preserved |
| Off | Default | Default | Preserved |
| On | Off | On | Truncated |
| On | On | Off | Truncated |
| Off | Off | On | Preserved |
| Off | On | Off | Preserved |
| On | Off | Off | Truncated |
| Off | On | On | Preserved |

## Conclusion

Disabling echoCancellation consistently mitigated the
observed problem across the tested configurations.

The selected workaround modifies only echoCancellation
and preserves other requested audio constraints.

## Scientific limitations

These are exploratory observations from a limited
test environment, not a controlled statistical study.

The results do not establish the internal root cause
within Safari, WebKit or ChatGPT.

Requested constraints were not independently verified
against all effective MediaStreamTrack settings.

Human speech timing and signal detection thresholds
may affect measured latency.

Independent replication is encouraged.
