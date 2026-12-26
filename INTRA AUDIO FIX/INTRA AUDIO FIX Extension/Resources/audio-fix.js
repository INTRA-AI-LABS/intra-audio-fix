(() => {
    "use strict";

    if (window.__intraAudioFix) return;

    const proto = MediaDevices.prototype;
    const original = proto.getUserMedia;

    proto.getUserMedia = function(c) {
        if (c?.audio) {
            c = {
                ...c,
                audio: {
                    ...(typeof c.audio === "object"
                        ? c.audio : {}),
                    echoCancellation: false
                }
            };
        }

        return original.call(this, c);
    };

    window.__intraAudioFix = true;
    console.log("INTRA AUDIO FIX 1.0 | ACTIVE");
})();
