// Builds the setlist and lyrics from SONGS (in songs.js) and draws the
// rotating manifold behind the title. You should not need to edit this file.

(function () {
    "use strict";

    function slugify(text) {
        return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "song";
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    // True only for a line that is one bracketed group, like "(Chorus)" or "[Chorus]".
    // "(Count!) movin' on (Sort!)" is a normal sung line.
    // Builds a paragraph from text, turning [link text](https://...) into a
    // clickable link that opens in a new tab. Everything else stays plain text.
    function paragraphWithLinks(text) {
        var p = el("p");
        var pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
        var last = 0, match;
        while ((match = pattern.exec(text)) !== null) {
            if (match.index > last) p.appendChild(document.createTextNode(text.slice(last, match.index)));
            var a = el("a", "", match[1]);
            a.href = match[2];
            a.target = "_blank";
            a.rel = "noopener";
            p.appendChild(a);
            last = pattern.lastIndex;
        }
        if (last < text.length) p.appendChild(document.createTextNode(text.slice(last)));
        return p;
    }

    function isBracketed(line) {
        return /^(\([^()]*\)|\[[^\[\]]*\])$/.test(line);
    }

    // ---------- Lyrics ----------
    function renderSongs() {
        var list = document.getElementById("setlist-items");
        var lyrics = document.getElementById("lyrics");
        var songs = (typeof SONGS !== "undefined" && Array.isArray(SONGS)) ? SONGS : [];
        var used = {};

        songs.forEach(function (song, index) {
            var title = song.title || "Untitled";
            var number = String(index + 1).padStart(2, "0") + ".";
            var id = slugify(title);
            if (used[id]) id = id + "-" + (index + 1);
            used[id] = true;

            // Setlist entry
            var li = el("li");
            var link = el("a");
            link.href = "#" + id;
            link.appendChild(el("span", "num", number));
            link.appendChild(el("span", "", title));
            li.appendChild(link);
            list.appendChild(li);

            // Song
            var article = el("article", "song");
            article.id = id;
            var head = el("div", "song-head");
            head.appendChild(el("span", "num", number));
            head.appendChild(el("h4", "", title));
            article.appendChild(head);
            if (song.note) article.appendChild(el("p", "song-note", song.note));

            // Optional background story and pictures, folded away behind a Context button
            var story = String(song.story || "").trim();
            var images = Array.isArray(song.images) ? song.images.filter(function (im) { return im && im.src; }) : [];
            if (story || images.length) {
                var details = el("details", "context");
                var summary = el("summary");
                summary.appendChild(el("span", "context-icon", "i"));
                summary.appendChild(el("span", "context-label", "Context"));
                details.appendChild(summary);
                var body = el("div", "context-body");
                story.split(/\n\s*\n/).forEach(function (para) {
                    var text = para.split("\n").map(function (l) { return l.trim(); }).join(" ").trim();
                    if (text) body.appendChild(paragraphWithLinks(text));
                });
                images.forEach(function (im) {
                    var fig = el("figure", "context-figure");
                    var link = el("a");
                    link.href = im.src;
                    link.target = "_blank";
                    link.rel = "noopener";
                    var img = el("img");
                    img.src = im.src;
                    img.alt = im.alt || im.caption || "";
                    img.loading = "lazy";
                    link.appendChild(img);
                    fig.appendChild(link);
                    if (im.caption) fig.appendChild(el("figcaption", "", im.caption));
                    body.appendChild(fig);
                });
                details.appendChild(body);
                article.appendChild(details);
            }

            // A block with no label continues the section above it, so the
            // second half of a chorus keeps the chorus colour.
            var inChorus = false;
            var blocks = String(song.lyrics || "").trim().split(/\n\s*\n/);
            blocks.forEach(function (block) {
                var lines = block.split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
                if (!lines.length) return;
                var stanza = el("p", "stanza");
                if (isBracketed(lines[0])) {
                    var label = lines.shift().slice(1, -1);
                    stanza.appendChild(el("span", "label", label));
                    inChorus = /^chorus\b/i.test(label);
                }
                if (inChorus) stanza.classList.add("chorus");
                lines.forEach(function (line) {
                    stanza.appendChild(el("span", isBracketed(line) ? "line backing" : "line", line));
                });
                article.appendChild(stanza);
            });

            var back = el("a", "back", "back to setlist");
            back.href = "#setlist";
            article.appendChild(back);
            lyrics.appendChild(article);
        });
    }

    // ---------- Manifold ----------
    // A torus drawn as a wireframe, slowly rotating, with a bright trail
    // winding around it: the mouse on the manifold.
    function startManifold() {
        var canvas = document.getElementById("manifold");
        if (!canvas || !canvas.getContext) return;
        var ctx = canvas.getContext("2d");
        var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var width = 0, height = 0, scale = 0, dpr = 1;
        var visible = true;
        var R = 1.0, r = 0.45;
        var NU = 36, NV = 18, STEPS = 48;
        var TRAIL = 220;

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            var rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            scale = Math.min(width, height) * (width < 700 ? 0.62 : 0.5);
        }

        function project(u, v, t) {
            var x = (R + r * Math.cos(v)) * Math.cos(u);
            var y = (R + r * Math.cos(v)) * Math.sin(u);
            var z = r * Math.sin(v);
            // spin around the z axis
            var a = t * 0.07;
            var x1 = x * Math.cos(a) - y * Math.sin(a);
            var y1 = x * Math.sin(a) + y * Math.cos(a);
            // tilt toward the viewer
            var b = 1.05 + 0.12 * Math.sin(t * 0.13);
            var y2 = y1 * Math.cos(b) - z * Math.sin(b);
            var z2 = y1 * Math.sin(b) + z * Math.cos(b);
            var p = 3.2 / (3.2 - z2);
            return { x: width / 2 + x1 * scale * p * 0.55, y: height / 2 + y2 * scale * p * 0.55, z: z2 };
        }

        function strokePath(points, color) {
            ctx.strokeStyle = color;
            ctx.beginPath();
            points.forEach(function (pt, i) {
                if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
            });
            ctx.stroke();
        }

        function draw(t) {
            ctx.clearRect(0, 0, width, height);
            ctx.lineWidth = 1;
            var i, j, pts;
            for (i = 0; i < NU; i++) {
                var u = (i / NU) * Math.PI * 2;
                pts = [];
                for (j = 0; j <= STEPS; j++) pts.push(project(u, (j / STEPS) * Math.PI * 2, t));
                strokePath(pts, "rgba(165, 147, 255, 0.26)");
            }
            for (i = 0; i < NV; i++) {
                var v = (i / NV) * Math.PI * 2;
                pts = [];
                for (j = 0; j <= STEPS * 2; j++) pts.push(project((j / (STEPS * 2)) * Math.PI * 2, v, t));
                strokePath(pts, "rgba(165, 147, 255, 0.17)");
            }

            // the trajectory
            var head = t * 0.9;
            var prev = null;
            ctx.lineWidth = 2;
            for (i = TRAIL; i >= 0; i--) {
                var s = head - i * 0.02;
                var pt = project(s * 0.5, s * 1.7 + 0.6 * Math.sin(s * 0.31), t);
                if (prev) {
                    var alpha = (1 - i / TRAIL) * 0.9;
                    ctx.strokeStyle = "rgba(196, 255, 77, " + alpha.toFixed(3) + ")";
                    ctx.beginPath();
                    ctx.moveTo(prev.x, prev.y);
                    ctx.lineTo(pt.x, pt.y);
                    ctx.stroke();
                }
                prev = pt;
            }
            ctx.fillStyle = "#c4ff4d";
            ctx.shadowColor = "#c4ff4d";
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(prev.x, prev.y, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        function loop(ms) {
            if (visible) draw(ms / 1000);
            requestAnimationFrame(loop);
        }

        resize();
        window.addEventListener("resize", function () { resize(); if (reduceMotion) draw(12); });

        if (reduceMotion) {
            draw(12);
            return;
        }
        if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
            }).observe(canvas);
        }
        requestAnimationFrame(loop);
    }

    // ---------- Ontological Noise: about text and memes (from about.js) ----------
    function renderNoise() {
        var aboutBox = document.getElementById("about-text");
        var memeBox = document.getElementById("memes");
        if (!aboutBox || !memeBox) return;

        var about = (typeof ABOUT === "string") ? ABOUT.trim() : "";
        about.split(/\n\s*\n/).forEach(function (para) {
            var text = para.split("\n").map(function (l) { return l.trim(); }).join(" ").trim();
            if (text) aboutBox.appendChild(paragraphWithLinks(text));
        });

        var memes = (typeof MEMES !== "undefined" && Array.isArray(MEMES))
            ? MEMES.filter(function (m) { return m && m.src; }) : [];
        if (!memes.length) {
            var empty = el("div", "memes-empty");
            empty.appendChild(el("p", "", "Memes incoming."));
            empty.appendChild(el("p", "memes-empty-small", "The noise is still being sampled."));
            memeBox.appendChild(empty);
            return;
        }
        memes.forEach(function (m) {
            var card = el("figure", "meme");
            var link = el("a");
            link.href = m.src;
            link.target = "_blank";
            link.rel = "noopener";
            var img = el("img");
            img.src = m.src;
            img.alt = m.alt || m.caption || "Meme";
            img.loading = "lazy";
            link.appendChild(img);
            card.appendChild(link);
            if (m.caption) card.appendChild(el("figcaption", "", m.caption));
            memeBox.appendChild(card);
        });
    }

    renderSongs();
    renderNoise();
    startManifold();
})();
