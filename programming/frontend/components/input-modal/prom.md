---
name: input-modal
description: React/shadcn UI component prompt: input modal. Use when the user needs this component or a similar UI pattern.
type: component
category: programming/frontend/components/input-modal
---


// --- Component ---
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Headphones,
  X,
  FileText,
  ChevronDown,
  ArrowDownNarrowWide,
  Upload,
  Link,
  FolderOpen,
  Search,
  Play,
  Clock,
  Globe,
  Youtube,
  FileImage,
  Copy,
  Star,
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  type: 'pdf' | 'url' | 'audio';
  size?: string;
  duration?: string;
  createdAt: string;
  thumbnail?: string;
  status: 'completed' | 'processing' | 'draft';
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Future Thinking Talk.pdf',
    type: 'pdf',
    size: '45.4 KB',
    createdAt: '2 hours ago',
    status: 'completed',
  },
  {
    id: '2',
    name: 'AI Revolution Article',
    type: 'url',
    duration: '12:34',
    createdAt: '1 day ago',
    status: 'completed',
  },
  {
    id: '3',
    name: 'Tech Trends 2024',
    type: 'audio',
    duration: '8:45',
    createdAt: '3 days ago',
    status: 'processing',
  },
  {
    id: '4',
    name: 'Climate Change Report',
    type: 'pdf',
    size: '2.1 MB',
    createdAt: '1 week ago',
    status: 'draft',
  },
];

export default function InputModel() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('upload');
  const [urlInput, setUrlInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selected, setSelected] = useState('morgan');
  const [selected2, setSelected2] = useState('');
  const [selected3, setSelected3] = useState('');
  const [selected4, setSelected4] = useState('');
  const [selected5, setSelected5] = useState('');
  const [selected6, setSelected6] = useState('');

  const filteredProjects = mockProjects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getProjectIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-4 h-4" />;
      case 'url':
        return <Globe className="w-4 h-4" />;
      case 'audio':
        return <Headphones className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'draft':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-400';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-400';
    }
  };

  if (!isOpen) {
    return (

<button> setIsOpen(true)}>Open Audio Show Creator</button>

    );
  }

  return (

      <Card className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950"></card>
        <CardContent className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto"></cardcontent>
