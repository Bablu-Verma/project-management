"use client";

import { useRef, useState } from "react";
import { Camera, Loader, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { uploadImageMutationFn } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";

type ImageUploadProps = {
  currentImage: string | null;
  name: string;
  onUpload: (url: string) => void;
  onRemove: () => void;
};

const ImageUpload = ({
  currentImage,
  name,
  onUpload,
  onRemove,
}: ImageUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: uploadImageMutationFn,
    onSuccess: (data) => {
      setPreview(null);
      onUpload(data.url);
      toast({
        title: "Success",
        description: "Photo uploaded successfully",
        variant: "success",
      });
    },
    onError: (error) => {
      setPreview(null);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Error",
        description: "Image must be less than 5MB",
        variant: "destructive",
      });
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    mutate(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onRemove();
  };

  return (
    <div className="relative inline-block">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <div className="relative group">
        <Avatar className="h-20 w-20 cursor-pointer" onClick={() => inputRef.current?.click()}>
          <AvatarImage src={preview || currentImage || ""} />
          <AvatarFallback className="text-xl border border-gray-500">
            {name?.split(" ")?.[0]?.charAt(0)}
            {name?.split(" ")?.[1]?.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div
          className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          onClick={() => inputRef.current?.click()}
        >
          {isPending ? (
            <Loader className="h-5 w-5 text-white animate-spin" />
          ) : (
            <Camera className="h-5 w-5 text-white" />
          )}
        </div>
      </div>
      {(currentImage || preview) && !isPending && (
        <button
          type="button"
          onClick={handleRemove}
          className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

export default ImageUpload;
