import { ipcRenderer } from 'electron';
import { OptimizationResult, RouteStep } from './types';
// import p5 from 'p5';
import { createElement } from './function';

let routeData: OptimizationResult | null = null;
let currentStepIndex = 0;


const sidebar = document.getElementById('sidebar');
const inputs = ['n', 'm', 'w', 'f'];
inputs.forEach(label => {
    createElement({
        tag: 'input',
        props: { type: 'number', id: label + 'Input', placeholder: label.toUpperCase() },
        parent: sidebar!
    });
})
createElement({
    tag: 'button',
    props: { id: 'runBtn', innerText: 'Run Optimization' },
    parent: sidebar!
});


document.getElementById('runBtn')?.addEventListener('click', () => {
    const inputData = inputs.reduce((acc, label) => {
        const value = (document.getElementById(label + 'Input') as HTMLInputElement).value;
        acc[label] = Number(value);
        return acc;
    }, {} as any);

    ipcRenderer.send('run-optimization', inputData);
    document.getElementById('status')!.innerText = "Status: Calculating...";
});

ipcRenderer.on('optimization-results', (_event, data: OptimizationResult) => {
    routeData = data;
    currentStepIndex = 0;
    document.getElementById('status')!.innerText = "Status: Optimization Complete";
});