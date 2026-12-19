import { readFileSync, writeFileSync } from "node:fs";
import { marked } from "marked";

const file = path => new URL(path, import.meta.url);
const read = path => readFileSync(file(path), "utf8");
const template = read("legal.html");

for (const [source, title, output, otherTitle, other] of [
    ["PRIVACY_POLICY.md", "隐私政策", "privacy.html", "用户协议", "terms.html"],
    ["TERMS_OF_SERVICE.md", "用户协议", "terms.html", "隐私政策", "privacy.html"]
]) {
    const content = marked.parse(read("../" + source))
        .replaceAll('href="PRIVACY_POLICY.md"', 'href="./privacy.html"')
        .replaceAll('href="TERMS_OF_SERVICE.md"', 'href="./terms.html"');
    const html = template.replaceAll("@TITLE@", title)
        .replaceAll("@OTHER_TITLE@", otherTitle)
        .replaceAll("@OTHER_PAGE@", other)
        .replace("@CONTENT@", () => content.trimEnd());
    if (process.argv.includes("--check")) {
        if (html !== read("../" + output)) throw Error(output + " needs regeneration");
    } else {
        writeFileSync(file("../" + output), html);
    }
}
