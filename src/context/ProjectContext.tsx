import { Project } from '@/src/types/core';
import React, { createContext, ReactNode, useContext, useState } from 'react';

// Mock Data
const MOCK_PROJECTS: Project[] = [
    {
        id: '1',
        name: 'Downtown Office Complex',
        code: 'PRJ-24-001',
        clientId: '1',
        progress: 0.75,
        status: 'ACTIVE',
        deadline: '2024-06-30',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Westside Mall Renovation',
        code: 'PRJ-24-005',
        clientId: '2',
        progress: 0.30,
        status: 'ACTIVE',
        deadline: '2024-09-15',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '3',
        name: 'Highway 99 Expansion',
        code: 'PRJ-23-089',
        clientId: '1',
        progress: 0.95,
        status: 'CLOSING',
        deadline: '2024-04-01',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
];

interface ProjectContextType {
    projects: Project[];
    addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'code'>) => void;
    updateProject: (id: string, updates: Partial<Project>) => void;
    deleteProject: (id: string) => void;
    getProjectById: (id: string) => Project | undefined;
    getProjectsByClient: (clientId: string) => Project[];
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
    const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);

    const addProject = (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'code'>) => {
        const newProject: Project = {
            ...projectData,
            id: Math.random().toString(36).substr(2, 9),
            code: `PRJ-24-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setProjects(prev => [newProject, ...prev]);
    };

    const updateProject = (id: string, updates: Partial<Project>) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p));
    };

    const deleteProject = (id: string) => {
        setProjects(prev => prev.filter(p => p.id !== id));
    };

    const getProjectById = (id: string) => projects.find(p => p.id === id);

    const getProjectsByClient = (clientId: string) => projects.filter(p => p.clientId === clientId);

    return (
        <ProjectContext.Provider value={{
            projects,
            addProject,
            updateProject,
            deleteProject,
            getProjectById,
            getProjectsByClient
        }}>
            {children}
        </ProjectContext.Provider>
    );
}

export const useProjects = () => {
    const context = useContext(ProjectContext);
    if (context === undefined) {
        throw new Error('useProjects must be used within a ProjectProvider');
    }
    return context;
};
