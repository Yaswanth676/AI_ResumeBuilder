import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Check, Eye, Download } from 'lucide-react';

const TemplateSelector = ({ onTemplateSelect, currentTemplate = 'modern' }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(currentTemplate);
  const [isOpen, setIsOpen] = useState(false);

  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and contemporary design',
      preview: '/templates/modern-preview.png',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional professional layout',
      preview: '/templates/classic-preview.png',
      color: 'from-gray-600 to-gray-800'
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Bold and innovative design',
      preview: '/templates/creative-preview.png',
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and elegant',
      preview: '/templates/minimal-preview.png',
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'executive',
      name: 'Executive',
      description: 'Professional and authoritative',
      preview: '/templates/executive-preview.png',
      color: 'from-red-500 to-orange-600'
    },
    {
      id: 'academic',
      name: 'Academic',
      description: 'Perfect for academic positions',
      preview: '/templates/academic-preview.png',
      color: 'from-indigo-500 to-purple-600'
    }
  ];

  const handleSelect = () => {
    onTemplateSelect(selectedTemplate);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          <Eye className="h-4 w-4 mr-2" />
          Choose Template
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Choose a Resume Template</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`relative border-2 rounded-lg overflow-hidden cursor-pointer transition-all duration-200 ${
                selectedTemplate === template.id
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              {/* Template Preview */}
              <div className={`h-48 bg-gradient-to-br ${template.color} flex items-center justify-center relative`}>
                <div className="text-white text-center">
                  <div className="w-16 h-20 bg-white/20 rounded mb-2 mx-auto"></div>
                  <div className="w-12 h-2 bg-white/30 rounded mb-1 mx-auto"></div>
                  <div className="w-8 h-2 bg-white/30 rounded mx-auto"></div>
                </div>
                
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
                <p className="text-sm text-gray-600">{template.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSelect} className="bg-blue-600 hover:bg-blue-700">
            <Download className="h-4 w-4 mr-2" />
            Use Template
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TemplateSelector;
