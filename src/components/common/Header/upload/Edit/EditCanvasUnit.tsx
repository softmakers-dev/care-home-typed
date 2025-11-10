import { useAppSelector } from "../../../../../store/Hooks";
import { getNewImageSizeBasedOnOriginal } from "./Edit";
import React, { memo, useEffect, useRef } from "react";

interface EditCanvasUnitProps {
    currentCanvasWidth: number;
    currentCanvasHeight: number;
    // currentImageWidth: number;
    // currentImageHeight: number;
    currentFile: UploadType.FileProps;
}

const EditCanvasUnit = ({
    currentCanvasWidth,
    currentCanvasHeight,
    currentFile,
}: EditCanvasUnitProps) => {

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ratioMode = useAppSelector((state) => state.upload.ratioMode);
    useEffect(() => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (context) {
            const img = new Image(currentFile.width, currentFile.height); // url만으로 canvas에 이미지를 그릴 수 없습니다. 생성자 함수를 통해 새로운 img 객체를 만들어줍니다.
            img.src = currentFile.url;
            img.onload = () => {
                context.clearRect(0, 0, canvas.width, canvas.height);
                context.filter = `brightness(${
                    currentFile.brightness / 3 + 100
                }%) contrast(${currentFile.contrast / 3 + 100}%) saturate(${
                    currentFile.saturate + 100
                }%)
                blur(${currentFile.blur / 50}px)
                `;
                context.drawImage(
                    img,
                    (img.width - canvas.width) / 2 -
                    (img.width * currentFile.translateX) / // Cut step에서 scale 값 때문에 발생한 translate 오차
                    (currentFile.scale / 100 + 1),
                    (img.height - canvas.height) / 2 -
                    (img.height * currentFile.translateY) / // Cut step에서 scale 값 때문에 발생한 translate 오차
                    (currentFile.scale / 100 + 1),
                    canvas.width,
                    canvas.height,
                    0,
                    0,
                    canvas.width,
                    canvas.height,
                );
            };
        }
    }, [
        currentCanvasWidth,
        currentCanvasHeight,
        currentFile.translateX,
        currentFile.translateY,
        currentFile.scale,
        currentFile.url,
        currentFile.blur,
        currentFile.brightness,
        currentFile.contrast,
        currentFile.saturate,
        currentFile.width,
        currentFile.height,
    ]);

    return(
        <canvas
            className="upload__imgCanvas"
            ref={canvasRef}
            style={{ width: currentCanvasWidth, height: currentCanvasHeight }}
            {...getNewImageSizeBasedOnOriginal(ratioMode, currentFile)}
        >
            <img
                src={currentFile.url}
                width={currentCanvasWidth}
                height={currentCanvasHeight}
                alt="이미지를 불러올 수 없습니다."
            />
        </canvas>
    );
}

export default memo(EditCanvasUnit);
