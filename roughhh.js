document.addEventListener('DOMContentLoaded', () => {
    const htmlCode = document.getElementById('html-code');
    const cssCode = document.getElementById('css-code');
    const jsCode = document.getElementById('js-code');
    const outputFrame = document.getElementById('output-frame');
    const runButton = document.getElementById('run-btn');

    // Function to compile and display the code
    const updateOutput = () => {
        const html = htmlCode.value;
        const css = `<style>${cssCode.value}</style>`;
        const js = `<script>${jsCode.value}<\/script>`; // Escaped /

        // Full HTML content to load into the iframe
        const content = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Output</title>
                ${css}
            </head>
            <body>
                ${html}
                ${js}
            </body>
            </html>
        `;

        // Write the content to the iframe
        outputFrame.contentDocument.open();
        outputFrame.contentDocument.write(content);
        outputFrame.contentDocument.close();
    };

    // Attach the update function to the Run button
    runButton.addEventListener('click', updateOutput);

    // Optional: Auto-run on input (less performance-friendly, but good for quick feedback)
    // [htmlCode, cssCode, jsCode].forEach(editor => {
    //     editor.addEventListener('input', updateOutput);
    // });

    // Initial load/placeholder
    htmlCode.value = '<h1>Hello, ChillByte!</h1>\n<p id="message">Click RUN to see the magic.</p>';
    cssCode.value = 'h1 { color: #0e2329ff; }\n#message { font-family: sans-serif; }';
    jsCode.value = 'document.getElementById("message").style.color = "#bd309cff";';
    
    // Run once on load to show placeholder
    updateOutput(); 
});