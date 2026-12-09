// How coded words are marked. Outlines only, so the theme keeps its own text
// colours. The line style tells the codings apart without colour, and both are
// the same width so that neither looks more important.
const style = (coding, borderStyle) => ({
    borderStyle,
    borderWidth: "2px",
    borderColor: `genderDecoder.${coding}Border`
});

const styles = {
    female: style("female", "dashed"),
    male: style("male", "dotted")
};

module.exports = { styles };
