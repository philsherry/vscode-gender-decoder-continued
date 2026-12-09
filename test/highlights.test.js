const test = require("node:test");
const assert = require("node:assert");
const { styles } = require("../highlights");
const { contributes } = require("../package.json");

const backgrounds = { dark: "#1f1f1f", light: "#ffffff", highContrast: "#000000", highContrastLight: "#ffffff" };

const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
    const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (high + 0.05) / (low + 0.05);
};

test("tells the codings apart by line style, at the same width", () => {
    assert.notStrictEqual(styles.female.borderStyle, styles.male.borderStyle);
    assert.strictEqual(styles.female.borderWidth, styles.male.borderWidth);
});

test("leaves the theme's text and background colours alone", () => {
    for (const style of Object.values(styles)) {
        assert.strictEqual(style.color, undefined);
        assert.strictEqual(style.backgroundColor, undefined);
    }
});

test("registers a visible border colour for every theme type", () => {
    for (const style of Object.values(styles)) {
        const colour = contributes.colors.find((c) => c.id === style.borderColor);
        assert.ok(colour, `${style.borderColor} is not contributed`);
        for (const [theme, background] of Object.entries(backgrounds)) {
            const ratio = contrast(colour.defaults[theme], background);
            assert.ok(ratio >= 4.5, `${colour.id} ${theme}: ${ratio.toFixed(1)}:1`);
        }
    }
});
