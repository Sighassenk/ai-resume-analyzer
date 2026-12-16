
import * as pdfjsLib from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

export interface PdfConversionResult {
    imageUrl: string;
    file: File | null;
    error?: string;
}

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

export async function convertPdfToImage(
    file: File
): Promise<PdfConversionResult> {
    try {
        const arrayBuffer = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
            data: arrayBuffer,
        }).promise;

        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 4 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
            throw new Error("Could not create canvas context");
        }

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";

        await page.render({
            canvasContext: context,
            viewport,
        }).promise;

        const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob((result) => {
                if (result) resolve(result);
                else reject(new Error("Failed to create image blob"));
            }, "image/png");
        });

        const originalName = file.name.replace(/\.pdf$/i, "");

        const imageFile = new File(
            [blob],
            `${originalName}.png`,
            { type: "image/png" }
        );

        return {
            imageUrl: URL.createObjectURL(blob),
            file: imageFile,
        };

    } catch (error) {
        console.error("PDF conversion error:", error);

        return {
            imageUrl: "",
            file: null,
            error: `Failed to convert PDF: ${error}`,
        };
    }
}
