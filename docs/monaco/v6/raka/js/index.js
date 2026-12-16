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

const start = async () => {
    try {
        const editorInstances = await editors(specBase);

        showMainKeys(editorInstances?.definitions?.value);

        addListeners(specBase, editorInstances);
    } catch (error) {
        console.error(error);
    };
};

start().then();