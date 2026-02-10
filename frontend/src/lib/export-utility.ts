/**
 * Mock Export Utility for MindMint
 */

export const exportContent = (content: string, format: 'md' | 'pdf' | 'txt' | 'copy') => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (format === 'copy') {
                navigator.clipboard.writeText(content);
                resolve({ success: true, message: "Copied to clipboard!" });
                return;
            }

            // In a real app, this would use libraries like jspdf or generate actual files.
            // For this UI demo, we simulate a download.
            const filename = `MindMint_Export_${Date.now()}.${format}`;
            console.log(`[MOCK EXPORT] Downloading ${filename}...`);

            // Dummy blob to trigger download UI
            const blob = new Blob([content], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);

            resolve({ success: true, message: `Successfully exported as ${format.toUpperCase()}` });
        }, 1000);
    });
};

export const shareWorkspace = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockUrl = `https://mindmint.ai/share/${Math.random().toString(36).substring(7)}`;
            navigator.clipboard.writeText(mockUrl);
            resolve({ success: true, url: mockUrl });
        }, 800);
    });
};
