import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PhotoUpload = ({ photos, onPhotosChange, donationType }) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const maxPhotos = 5;
  const maxFileSize = 10 * 1024 * 1024; // 10MB
  const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  const photoGuidelines = {
    'prepared-food': [
      'Show the overall quantity and presentation',
      'Include close-ups of food quality and freshness',
      'Capture any packaging or containers used',
      'Show temperature control measures if applicable'
    ],
    'groceries': [
      'Display expiration dates clearly',
      'Show the condition of fresh produce',
      'Include packaging and brand information',
      'Capture the overall quantity being donated'
    ],
    'catering-surplus': [
      'Show the scale and variety of food available',
      'Include serving containers and setup',
      'Capture any buffet or display arrangements',
      'Show packaging for transport'
    ]
  };

  const currentGuidelines = photoGuidelines?.[donationType] || photoGuidelines?.['prepared-food'];

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(e?.dataTransfer?.files);
    }
  };

  const handleChange = (e) => {
    e?.preventDefault();
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFiles(e?.target?.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const validFiles = [];
    const errors = [];

    fileArray?.forEach((file) => {
      if (!acceptedTypes?.includes(file?.type)) {
        errors?.push(`${file?.name}: Invalid file type. Please use JPEG, PNG, or WebP.`);
        return;
      }

      if (file?.size > maxFileSize) {
        errors?.push(`${file?.name}: File too large. Maximum size is 10MB.`);
        return;
      }

      if (photos?.length + validFiles?.length >= maxPhotos) {
        errors?.push(`Maximum ${maxPhotos} photos allowed.`);
        return;
      }

      validFiles?.push(file);
    });

    if (errors?.length > 0) {
      alert(errors?.join('\n'));
    }

    if (validFiles?.length > 0) {
      const newPhotos = validFiles?.map((file) => ({
        id: Date.now() + Math.random(),
        file,
        url: URL.createObjectURL(file),
        name: file?.name,
        size: file?.size
      }));

      onPhotosChange([...photos, ...newPhotos]);
    }
  };

  const removePhoto = (photoId) => {
    const updatedPhotos = photos?.filter(photo => photo?.id !== photoId);
    onPhotosChange(updatedPhotos);
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Camera" size={32} className="text-primary" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-headline text-foreground mb-2">
          Add photos of your donation
        </h2>
        <p className="text-muted-foreground font-body">
          Photos help organizations verify food quality and plan for pickup
        </p>
      </div>
      {/* Photo Guidelines */}
      <div className="p-6 bg-surface rounded-lg border border-border">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Info" size={20} className="text-primary" />
          <h3 className="font-headline text-lg text-foreground">
            Photo Guidelines
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {currentGuidelines?.map((guideline, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="Check" size={16} className="text-success mt-0.5" />
              <span className="text-sm text-foreground font-body leading-relaxed">
                {guideline}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-surface/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes?.join(',')}
          onChange={handleChange}
          className="hidden"
        />

        <div className="space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Icon name="Upload" size={32} className="text-muted-foreground" />
          </div>
          
          <div>
            <h3 className="font-body-medium text-foreground mb-2">
              Drag and drop photos here, or click to browse
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Upload up to {maxPhotos} photos (JPEG, PNG, WebP • Max 10MB each)
            </p>
          </div>

          <Button
            variant="outline"
            onClick={openFileDialog}
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
          >
            Choose Photos
          </Button>
        </div>
      </div>
      {/* Camera Capture for Mobile */}
      <div className="sm:hidden">
        <Button
          variant="outline"
          fullWidth
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.capture = 'environment';
            input.onchange = handleChange;
            input?.click();
          }}
          iconName="Camera"
          iconPosition="left"
          iconSize={16}
        >
          Take Photo with Camera
        </Button>
      </div>
      {/* Photo Preview Grid */}
      {photos?.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-lg text-foreground">
              Uploaded Photos ({photos?.length}/{maxPhotos})
            </h3>
            {photos?.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPhotosChange([])}
                iconName="Trash2"
                iconPosition="left"
                iconSize={14}
                className="text-error hover:bg-error/10"
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos?.map((photo) => (
              <div key={photo?.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={photo?.url}
                    alt={photo?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Overlay with actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removePhoto(photo?.id)}
                    iconName="Trash2"
                    iconSize={16}
                  >
                    Remove
                  </Button>
                </div>

                {/* File info */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 rounded-b-lg">
                  <p className="text-xs font-body truncate">{photo?.name}</p>
                  <p className="text-xs text-white/80 font-body">{formatFileSize(photo?.size)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Upload Tips */}
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-accent mt-0.5" />
          <div>
            <h3 className="font-body-medium text-accent mb-2">Photography Tips</h3>
            <div className="grid sm:grid-cols-2 gap-2 text-sm text-accent/80">
              <div className="flex items-center space-x-2">
                <Icon name="Sun" size={14} className="text-accent" />
                <span className="font-body">Use good lighting</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Focus" size={14} className="text-accent" />
                <span className="font-body">Keep images in focus</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Eye" size={14} className="text-accent" />
                <span className="font-body">Show food clearly</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={14} className="text-accent" />
                <span className="font-body">Include expiration dates</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Privacy Notice */}
      <div className="p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Lock" size={16} className="text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-body text-muted-foreground">
              <span className="font-body-medium">Privacy Notice:</span> Photos are only shared with the receiving organization 
              to help them prepare for pickup. Images are automatically deleted after 30 days and are never used for 
              marketing purposes without your explicit consent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoUpload;