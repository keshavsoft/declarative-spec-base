import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import specBase from 'https://keshavsoft.github.io/declarative-spec-base/json/v4/spec.json' with {type: 'json'};

const showMainKeys = (inDefinitions) => {
    const definitions = JSON.parse(inDefinitions);

    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        mainKey: "select",
        subKey: "optionsOnly",
        data: keys,
        columns: keys,
        targetHtmlId: "mainKeySelect",
        appendPosition: "replace",
        showLog: false
    });
};

const applyMainKeyFromUrl = (inSpecBase) => {
    const mainKey = new URLSearchParams(window.location.search).get("mainKey")?.trim();
    if (!mainKey || !Object.hasOwn(inSpecBase, mainKey)) return;

    const mainKeySelect = document.getElementById("mainKeySelect");
    const showSpecButton = document.getElementById("showSubKeysButtonId");
    if (!mainKeySelect || !showSpecButton) return;

    mainKeySelect.value = mainKey;
    showSpecButton.click();
};

const start = async () => {
    try {
        const editorInstances = await editors(specBase);

        showMainKeys(editorInstances?.definitions?.value);

        addListeners(specBase, editorInstances);

        applyMainKeyFromUrl(specBase);
    } catch (error) {
        console.error(error);
    };
};

start().then();