import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { 
  Share2, 
  Copy, 
  ExternalLink, 
  Eye, 
  EyeOff, 
  Check,
  Settings,
  Link as LinkIcon
} from 'lucide-react';
import { toast } from 'react-toastify';

const ShareableLink = ({ 
  resumeId, 
  isPublic = false, 
  onTogglePublic,
  className = '' 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const baseUrl = window.location.origin;
  const publicUrl = `${baseUrl}/resume/${resumeId}/public`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      toast.error('Failed to copy link');
    }
  };

  const handleTogglePublic = async () => {
    try {
      setIsUpdating(true);
      // Here you would make an API call to toggle the public status
      // For now, we'll just simulate it
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (onTogglePublic) {
        onTogglePublic(!isPublic);
      }
      
      toast.success(isPublic ? 'Resume made private' : 'Resume made public');
    } catch (error) {
      console.error('Failed to update public status:', error);
      toast.error('Failed to update public status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleOpenPublic = () => {
    window.open(publicUrl, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className={className}>
          <Share2 className="h-4 w-4 mr-2" />
          Share Resume
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Share2 className="h-5 w-5 mr-2 text-blue-600" />
            Share Resume
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Public/Private Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              {isPublic ? (
                <Eye className="h-5 w-5 text-green-600 mr-2" />
              ) : (
                <EyeOff className="h-5 w-5 text-gray-400 mr-2" />
              )}
              <div>
                <p className="font-medium text-gray-900">
                  {isPublic ? 'Public' : 'Private'}
                </p>
                <p className="text-sm text-gray-600">
                  {isPublic 
                    ? 'Anyone with the link can view this resume'
                    : 'Only you can view this resume'
                  }
                </p>
              </div>
            </div>
            
            <Button
              onClick={handleTogglePublic}
              disabled={isUpdating}
              variant={isPublic ? "destructive" : "default"}
              size="sm"
            >
              {isUpdating ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : isPublic ? (
                'Make Private'
              ) : (
                'Make Public'
              )}
            </Button>
          </div>

          {/* Share Link */}
          {isPublic && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Shareable Link
              </label>
              <div className="flex gap-2">
                <Input
                  value={publicUrl}
                  readOnly
                  className="flex-1"
                />
                <Button
                  onClick={handleCopyLink}
                  variant="outline"
                  size="sm"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              
              <Button
                onClick={handleOpenPublic}
                variant="outline"
                className="w-full"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open Public View
              </Button>
            </div>
          )}

          {/* Privacy Notice */}
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <Settings className="h-4 w-4 text-blue-600 mr-2 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Privacy Notice</p>
                <p>
                  When you make a resume public, anyone with the link can view it. 
                  Make sure you're comfortable sharing this information before making it public.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareableLink;
