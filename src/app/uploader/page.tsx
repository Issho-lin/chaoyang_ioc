/*
 * @Author: linqibin
 * @Date: 2025-08-05 16:24:32
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-08 09:22:46
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";

import { ChangeEvent, useState } from "react";

const Uploader: React.FC = () => {
  const [result, setResult] = useState("");
  const onUploadExcel = async (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.files);
    if (!e.target.files) {
      return;
    }
    const formData = new FormData();
    Array.from(e.target.files).forEach((file) => {
      formData.append("files", file);
    });
    const res = await fetch("/api/upload_excel", {
      method: "POST",
      body: formData,
    });
    setResult(await res.json());
  };

  const onCompile = async () => {
    const res = await fetch("/api/compile_excel", {
      method: "POST",
    });
    setResult(await res.json());
  };

  const onUploadImages = async (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.files);
    if (!e.target.files) {
      return;
    }
    const formData = new FormData();
    Array.from(e.target.files).forEach((file) => {
      formData.append("files", file);
    });
    const res = await fetch("/api/upload_image", {
      method: "POST",
      body: formData,
    });
    setResult(await res.json());
  };

  const onUploadVideos = async (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.files);
    if (!e.target.files) {
      return;
    }
    const formData = new FormData();
    Array.from(e.target.files).forEach((file) => {
      formData.append("files", file);
    });
    const res = await fetch("/api/upload_video", {
      method: "POST",
      body: formData,
    });
    setResult(await res.json());
  };
  return (
    <div className="h-screen flex items-center justify-center flex-col relative bg-white z-9">
      <div className="flex items-center justify-center">
        <input
          id="excel"
          type="file"
          hidden
          onChange={onUploadExcel}
          multiple
          accept=".xlsx,.xls"
        />
        <label
          htmlFor="excel"
          className="px-[18px] py-[12px] rounded-md bg-[#1677ff] hover:bg-[#4096ff] text-white text-[14px]"
        >
          上传Excel
        </label>
        <button
          onClick={onCompile}
          className="px-[18px] py-[12px] ml-[20px] rounded-md bg-[#1677ff] hover:bg-[#4096ff] text-white text-[14px]"
        >
          编译Excel
        </button>
        <input
          id="images"
          type="file"
          hidden
          onChange={onUploadImages}
          multiple
          accept="image/*"
        />
        <label
          htmlFor="images"
          className="px-[18px] py-[12px] ml-[20px] rounded-md bg-[#1677ff] hover:bg-[#4096ff] text-white text-[14px]"
        >
          上传图片
        </label>
        <input
          id="videos"
          type="file"
          hidden
          onChange={onUploadVideos}
          multiple
          accept="video/*"
        />
        <label
          htmlFor="videos"
          className="px-[18px] py-[12px] ml-[20px] rounded-md bg-[#1677ff] hover:bg-[#4096ff] text-white text-[14px]"
        >
          上传视频
        </label>
      </div>
      {!!result && (
        <pre className="w-[840px] max-h-[300px] overflow-y-auto mt-[20px] bg-black text-white p-[20px]">
          {result}
        </pre>
      )}
    </div>
  );
};
export default Uploader;
