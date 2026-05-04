// src/components/FileFlowManager.tsx
import { useState, useRef, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, X, CheckCircle, Plus, FolderPlus, Send, Trash2, Settings, Download, MoreVertical, Loader2, ChevronDown, ChevronUp, Clock, Zap, Files, BarChart3, Archive, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { callDjangoBackend } from "@/lib/api";
import { v4 as uuidv4} from "uuid";
interface FlowFile {
id: string;
name: string;
size: number;
file: File;
status: "pending" | "uploading" | "processing" | "completed" | "error";
progress: number;
position?: { x: number; y: number }; // Para animação suave
}
interface FlowProject {
id: string;
name: string;
description: string;
files: FlowFile[];
createdAt: Date;
status: "draft" | "processing" | "completed" | "error";
processingStartTime?: Date;
processingEndTime?: Date;
processingDuration?: number;
client?: string; // Informação adicional
category?: string; // Categoria do projeto
}
interface FileFlowManagerProps {
onProjectComplete?: (project: FlowProject) => void;
}
interface ActiveTask {
taskId: string;
jobId: string;
projectId: string;
timestamp: string;
}
const FileFlowManager = ({ onProjectComplete }: FileFlowManagerProps) => {
const [projects, setProjects] = useState<FlowProject[]>([]);
const [expandedProjectId, setExpandedProjectId] = useState<string>("");
const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
const [newProjectName, setNewProjectName] = useState("");
const [newProjectDescription, setNewProjectDescription] = useState("");
const [newProjectClient, setNewProjectClient] = useState("");
const [newProjectCategory, setNewProjectCategory] = useState("");
const [fileToRemove, setFileToRemove] = useState<{ projectId: string; fileId: string } | null>(null);
const [activeTasks, setActiveTasks] = useState<ActiveTask[]>([]);
const [currentTime, setCurrentTime] = useState(new Date());
const [isDragging, setIsDragging] = useState(false);
const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
const [statsOpen, setStatsOpen] = useState(false);
const canvasRef = useRef<HTMLCanvasElement>(null);
const containerRef = useRef<HTMLDivElement>(null);
// Atualizar o tempo atual a cada segundo
useEffect(() => {
const interval = setInterval(() => {
setCurrentTime(new Date());
}, 1000);

return () => clearInterval(interval);
}, []);
// Inicializar o canvas de partículas
useEffect(() => {
if (canvasRef.current) {
const canvas = canvasRef.current;
const ctx = canvas.getContext('2d');
if (!ctx) return;

const resizeCanvas = () => {
if (containerRef.current) {
canvas.width = containerRef.current.clientWidth;
canvas.height = containerRef.current.clientHeight;
}
};

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

return () => window.removeEventListener('resize', resizeCanvas);
}
}, []);
// Animação das partículas de fundo
useEffect(() => {
if (!canvasRef.current) return;

const canvas = canvasRef.current;
const ctx = canvas.getContext('2d');
if (!ctx) return;

let animationFrameId: number;
const particles: {x: number, y: number, size: number, speedX: number, speedY: number, opacity: number}[] = [];

// Criar partículas iniciais
for (let i = 0; i < 30; i++) {
particles.push({
x: Math.random() * canvas.width,
y: Math.random() * canvas.height,
size: Math.random() * 2 + 1,
speedX: (Math.random() - 0.5) * 0.5,
speedY: (Math.random() - 0.5) * 0.5,
opacity: Math.random() * 0.3 + 0.1
});
}

const render = () => {
ctx.clearRect(0, 0, canvas.width, canvas.height);

// Desenhar partículas
particles.forEach(particle => {
ctx.beginPath();
ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
ctx.fillStyle = `rgba(100, 150, 200, ${particle.opacity})`;
ctx.fill();

// Atualizar posição
particle.x += particle.speedX;
particle.y += particle.speedY;

// Borda de tela
if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
});

animationFrameId = requestAnimationFrame(render);
};

render();

return () => cancelAnimationFrame(animationFrameId);
}, []);
const formatFileSize = (bytes: number) => {
if (bytes === 0) return "0 Bytes";
const k = 1024;
const sizes = ["Bytes", "KB", "MB", "GB"];
const i = Math.floor(Math.log(bytes) / Math.log(k));
return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};
const formatDuration = (seconds: number) => {
const hours = Math.floor(seconds / 3600);
const minutes = Math.floor((seconds % 3600) / 60);
const secs = seconds % 60;

if (hours > 0) {
return `${hours}h ${minutes}m ${secs}s`;
}
if (minutes > 0) {
return `${minutes}m ${secs}s`;
}
return `${secs}s`;
};
const getElapsedTime = (startTime: Date, endTime?: Date) => {
const now = endTime || new Date();
const diffInSeconds = Math.floor((now.getTime() - startTime.getTime()) / 1000);

const hours = Math.floor(diffInSeconds / 3600);
const minutes = Math.floor((diffInSeconds % 3600) / 60);
const seconds = diffInSeconds % 60;

if (hours > 0) {
return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}
return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};
const createNewProject = () => {
if (!newProjectName.trim()) return;

const newProject: FlowProject = {
id: uuidv4(),
name: newProjectName,
description: newProjectDescription,
client: newProjectClient,
category: newProjectCategory,
files: [],
createdAt: new Date(),
status: "draft"
};

setProjects(prev => [...prev, newProject]);
setExpandedProjectId(newProject.id);
setNewProjectName("");
setNewProjectDescription("");
setNewProjectClient("");
setNewProjectCategory("");
setIsCreateDialogOpen(false);

toast.success(`Projeto "${newProject.name}" criado com sucesso!`, {
description: "Agora você pode adicionar arquivos para processamento.",
duration: 4000,
});
};
const simulateUpload = (projectId: string, fileId: string) => {
let progress = 0;
const interval = setInterval(() => {
progress += Math.random() * 15;
if (progress >= 100) {
progress = 100;
setProjects(prev => prev.map(p => {
if (p.id === projectId) {
const updatedFiles = p.files.map(f => {
if (f.id === fileId) {
return { ...f, status: "completed" as const, progress: 100 };
}
return f;
});
return { ...p, files: updatedFiles };
}
return p;
}));
clearInterval(interval);
} else {
setProjects(prev => prev.map(p =>
p.id === projectId
? {
...p,
files: p.files.map(f =>
f.id === fileId
? { ...f, progress }
: f
)
}
: p
));
}
}, 200);
};
const handleFileSelect = (projectId: string, selectedFiles: FileList | null) => {
if (!selectedFiles) return;

const validFiles: File[] = [];
const invalidFiles: string[] = [];

Array.from(selectedFiles).forEach(file => {
if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
validFiles.push(file);
} else {
invalidFiles.push(file.name);
}
});

if (invalidFiles.length) {
toast.error(`Arquivos inválidos: ${invalidFiles.join(", ")}. Apenas arquivos PDF são permitidos.`);
}

const newFiles: FlowFile[] = validFiles.map(f => ({
id: uuidv4(),
name: f.name,
size: f.size,
file: f,
status: "pending",
progress: 0,
position: {
x: Math.random() * 100,
y: Math.random() * 100
}
}));

setProjects(prev => prev.map(p =>
p.id === projectId
? { ...p, files: [...p.files, ...newFiles] }
: p
));

newFiles.forEach(file => simulateUpload(projectId, file.id));

toast.success(`${validFiles.length} arquivo(s) adicionado(s) com sucesso!`, {
description: "Os arquivos estão prontos para processamento.",
duration: 3000,
});
};
const removeFile = (projectId: string, fileId: string) => {
setProjects(prev => prev.map(p =>
p.id === projectId
? { ...p, files: p.files.filter(f => f.id !== fileId) }
: p
));

toast.success("Arquivo removido com sucesso!");
};
const checkTaskStatus = async (taskId: string, jobId: string, projectId: string) => {
try {
const backendUrl = import.meta.env.VITE_DJANGO_BACKEND_URL;
const token = localStorage.getItem("access_token");

if (!token) {
console.error("Token não encontrado no localStorage");
setProjects(prev => prev.map(p =>
p.id === projectId
? { ...p, status: "error", processingEndTime: new Date() }
: p
));
toast.error("Sessão expirada. Faça login novamente.");
setActiveTasks(prev => prev.filter(task => task.taskId !== taskId));
return;
}

const url_response = `${backendUrl}/api/task-status/${taskId}/`;
console.log("Verificando status da tarefa:", url_response);

const response = await fetch(url_response, {
headers: {
"Authorization": `Bearer ${token}`,
},
});

if (!response.ok) {
const text = await response.text();
console.error("Erro ao verificar status. Resposta bruta:", text);
setTimeout(() => checkTaskStatus(taskId, jobId, projectId), 3000);
return;
}

const contentType = response.headers.get("content-type");
let data;

if (contentType && contentType.includes("application/json")) {
data = await response.json();
console.log("Dados recebidos:", data);
} else {
const text = await response.text();
console.error("Resposta não é JSON:", text);
setTimeout(() => checkTaskStatus(taskId, jobId, projectId), 3000);
return;
}

if (data.state === "SUCCESS") {
const zipUrl = data.meta?.zip_id ? `${backendUrl}/api/download-zip/${data.meta.zip_id}/` : null;
console.log("Processamento concluído com sucesso. URL do ZIP:", zipUrl);
const project = projects.find(p => p.id === projectId);

const endTime = new Date();
setProjects(prev =>
prev.map(p =>
p.id === projectId
? {
...p,
status: "completed",
processingEndTime: endTime,
processingDuration: p.processingStartTime
? Math.floor((endTime.getTime() - p.processingStartTime.getTime()) / 1000)
: undefined
}
: p
)
);

setActiveTasks(prev => prev.filter(task => task.taskId !== taskId));

if (zipUrl) {
toast.success(`Processamento do projeto "${project?.name || 'Desconhecido'}" concluído!`, {
description: "Os arquivos estão prontos para download.",
duration: 5000,
action: (
<Button
size="sm"
onClick={() => {
window.open(zipUrl, "_blank");
toast.dismiss();
}}
>
<Download className="w-4 h-4 mr-1" />
Download
</Button>
),
});

const conversionData = {
taskId,
zipId: data.meta.zip_id,
projectName: projects.find(p => p.id === projectId)?.name || "Desconhecido",
projectId: projectId,
xmlData: data.meta.arquivos_resultado,
timestamp: new Date().toISOString()
};

localStorage.setItem(`conversionData_${projectId}`, JSON.stringify(conversionData));
const userId = getUserIdFromToken();
const xmlFiles = Object.entries(data.meta.arquivos_resultado).map(([fileName, content]) => ({
id: uuidv4(),
fileName,
projectName: projects.find(p => p.id === projectId)?.name || "Projeto Desconhecido",
xmlContent: { content },
validationStatus: 'pendente',
anomalies: [],
createdAt: new Date().toISOString(),
}));
localStorage.setItem(`xmlFiles_${userId}_${projectId}`, JSON.stringify(xmlFiles));
}
} else if (data.state === "FAILURE") {
console.error("Falha no processamento da tarefa:", data);
const endTime = new Date();
setProjects(prev => prev.map(p =>
p.id === projectId
? {
...p,
status: "error",
processingEndTime: endTime,
processingDuration: p.processingStartTime
? Math.floor((endTime.getTime() - p.processingStartTime.getTime()) / 1000)
: undefined
}
: p
));
setActiveTasks(prev => prev.filter(task => task.taskId !== taskId));
toast.error("Erro ao processar seus arquivos.");
} else {
console.log("Status da tarefa:", data.state, "- Continuando a verificar...");
setTimeout(() => checkTaskStatus(taskId, jobId, projectId), 3000);
}
} catch (err) {
console.error("Erro ao verificar status em projeto", err);
setTimeout(() => checkTaskStatus(taskId, jobId, projectId), 3000);
}
};
const startConversion = async (projectId: string) => {
const project = projects.find(p => p.id === projectId);
if (!project || project.files.length === 0) {
toast.error("Nenhum arquivo no projeto selecionado.");
return;
}

const defaultFormat = "xml";
const startTime = new Date();
setProjects(prev => prev.map(p =>
p.id === projectId
? { ...p, status: "processing", processingStartTime: startTime }
: p
));

try {
toast.info(`Processamento do projeto ${project.name} iniciado.`, {});
const filesToSend = project.files.map(f => f.file);
const response = await callDjangoBackend("/api/upload-e-processar-pdf/", "POST", { output_format: defaultFormat }, filesToSend);

console.log("Resposta da API:", response);

const taskId = response?.task_id;
const jobId = Math.random().toString(36).substr(2, 9);

if (taskId) {
const newTask: ActiveTask = {
taskId,
jobId,
projectId,
timestamp: new Date().toISOString()
};

setActiveTasks(prev => [...prev, newTask]);
localStorage.setItem('activeTasks', JSON.stringify([...activeTasks, newTask]));

checkTaskStatus(taskId, jobId, projectId);
} else {
const endTime = new Date();
setProjects(prev => prev.map(p =>
p.id === projectId
? {
...p,
status: "error",
processingEndTime: endTime,
processingDuration: Math.floor((endTime.getTime() - startTime.getTime()) / 1000)
}
: p
));
toast.error("Erro ao iniciar o processamento. Não foi recebido um ID de tarefa.");
}
} catch (error) {
console.error("Erro na conversão:", error);
const endTime = new Date();
setProjects(prev => prev.map(p =>
p.id === projectId
? {
...p,
status: "error",
processingEndTime: endTime,
processingDuration: Math.floor((endTime.getTime() - startTime.getTime()) / 1000)
}
: p
));
toast.error("Erro ao processar arquivos.");
}
};

function getUserIdFromToken() {
const token = localStorage.getItem("access_token");
if (!token) return null;
try {
const payload = JSON.parse(atob(token.split(".")[1]));
return payload.user_id || payload.sub || payload.email || null;
} catch (error) {
console.error("Erro ao decodificar token", error);
return null;
}
}
const cleanOldData = () => {
const userId = getUserIdFromToken();
if (!userId) return;

const now = new Date();
const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 dias

Object.keys(localStorage)
.filter(key => key.startsWith('conversionData_'))
.forEach(key => {
try {
const data = JSON.parse(localStorage.getItem(key) || '{}');
if (data.timestamp && now.getTime() - new Date(data.timestamp).getTime() > maxAge) {
localStorage.removeItem(key);
localStorage.removeItem(`xmlFiles_${userId}_${key.replace('conversionData_', '')}`);
}
} catch (error) {
console.error("Erro ao limpar dados antigos:", error);
}
});
};
// Carregar projetos salvos e tarefas ativas
useEffect(() => {
const userId = getUserIdFromToken();
if (userId) {
const savedProjects = localStorage.getItem(`flowProjects_${userId}`);
if (savedProjects) {
try {
const parsed = JSON.parse(savedProjects);
parsed.forEach((p: any) => {
p.createdAt = new Date(p.createdAt);
if (p.processingStartTime) {
p.processingStartTime = new Date(p.processingStartTime);
}
if (p.processingEndTime) {
p.processingEndTime = new Date(p.processingEndTime);
}
if (!["draft", "processing", "completed"].includes(p.status)) {
p.status = "draft";
}
});
setProjects(parsed);

const savedExpandedProjectId = localStorage.getItem(`expandedProjectId_${userId}`);
if (savedExpandedProjectId && parsed.some((p: any) => p.id === savedExpandedProjectId)) {
setExpandedProjectId(savedExpandedProjectId);
}
} catch (error) {
console.error("Erro ao carregar projetos salvos:", error);
}
}

// Carregar tarefas ativas
try {
const savedTasks = localStorage.getItem('activeTasks');
if (savedTasks) {
const tasks = JSON.parse(savedTasks);
setActiveTasks(tasks);

// Para cada tarefa ativa, verificar o status
tasks.forEach((task: ActiveTask) => {
// Verificar se a tarefa ainda é relevante (menos de 24 horas)
const taskDate = new Date(task.timestamp);
const now = new Date();
const hoursDiff = (now.getTime() - taskDate.getTime()) / (1000 * 60 * 60);

if (hoursDiff < 24) {
// Reiniciar a verificação do status
checkTaskStatus(task.taskId, task.jobId, task.projectId);
} else {
// Se a tarefa é muito antiga, remover da lista e marcar como erro
setProjects(prev => prev.map(p =>
p.id === task.projectId
? { ...p, status: "error", processingEndTime: new Date() }
: p
));

// Remover a tarefa da lista
setActiveTasks(prev => prev.filter(t => t.taskId !== task.taskId));
localStorage.setItem('activeTasks', JSON.stringify(activeTasks.filter(t => t.taskId !== task.taskId)));
}
});
}
} catch (error) {
console.error("Erro ao carregar tarefas ativas:", error);
}
}
}, []);
// Salvar projetos e tarefas ativas no localStorage
useEffect(() => {
const userId = getUserIdFromToken();
if (userId) {
localStorage.setItem(`flowProjects_${userId}`, JSON.stringify(projects));
if (expandedProjectId) {
localStorage.setItem(`expandedProjectId_${userId}`, expandedProjectId);
}
}
}, [projects, expandedProjectId]);
// Salvar tarefas ativas no localStorage
useEffect(() => {
localStorage.setItem('activeTasks', JSON.stringify(activeTasks));
}, [activeTasks]);
const ProjectCard = ({project, onFileSelect}: {project: FlowProject; onFileSelect: (projectId: string, files: FileList | File[]) => void;}) => {
const fileInputRef = useRef<HTMLInputElement>(null);
const isExpanded = expandedProjectId === project.id;

// Função para disparar clique no input
const handleUploadAreaClick = () => {
fileInputRef.current?.click();
};

// Função para lidar com seleção de arquivos
const handleFiles = (files: FileList | File[]) => {
const currentProject = projects.find(p => p.id === project.id);
const existingCount = currentProject?.files.length || 0;

// Limita a 50 arquivos por projeto
const filesArray = Array.from(files);
const allowedFiles = filesArray.slice(0, Math.max(0, 50 - existingCount));

if (filesArray.length > allowedFiles.length) {
toast.error("Você só pode adicionar até 50 arquivos por projeto. Apenas os primeiros serão aceitos.");
}

const validFiles: File[] = [];
const invalidFiles: string[] = [];

allowedFiles.forEach(file => {
if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
validFiles.push(file);
} else {
invalidFiles.push(file.name);
}
});

if (invalidFiles.length) {
toast.error(`Arquivos inválidos: ${invalidFiles.join(", ")}. Apenas PDFs são permitidos.`);
}

if (validFiles.length > 0) {
onFileSelect(project.id, validFiles);
}
};

// Input change
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
if (!e.target.files) return;
handleFiles(e.target.files);
e.target.value = ""; // reset para permitir mesmo arquivo novamente
};

// Drag & Drop
const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
e.preventDefault();
setIsDragging(false);

if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
const currentProject = projects.find(p => p.id === project.id);
const existingCount = currentProject?.files.length || 0;

const filesArray = Array.from(e.dataTransfer.files);
const allowedFiles = filesArray.slice(0, Math.max(0, 50 - existingCount));

if (filesArray.length > allowedFiles.length) {
toast.error("Você só pode adicionar até 50 arquivos por projeto. Apenas os primeiros serão aceitos.");
}

if (allowedFiles.length > 0) {
handleFiles(allowedFiles);
}
}
};

const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
e.preventDefault();
setIsDragging(true);
};

const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
e.preventDefault();
setIsDragging(false);
};

const toggleExpand = () => {
setExpandedProjectId(isExpanded ? "" : project.id);
};

return (
<Card className={cn(
"transition-all duration-300 overflow-hidden border shadow-sm hover:shadow-md",
isExpanded ? "ring-2 ring-primary/20" : "",
project.status === "processing" ? "border-blue-200 bg-blue-50/30" : "",
project.status === "completed" ? "border-green-200 bg-green-50/30" : "",
project.status === "error" ? "border-red-200 bg-red-50/30" : ""
)}>
<CardHeader className="pb-3">
<div className="flex justify-between items-start">
<div className="flex-1">
<div className="flex items-center gap-2 mb-1">
<CardTitle className="text-lg font-semibold">{project.name}</CardTitle>
<Badge
variant={
project.status === "draft"
? "outline"
: project.status === "processing"
? "default"
: project.status === "error"
? "destructive"
: "default"
}
className={
project.status === "processing"
? "bg-blue-100 text-blue-800 hover:bg-blue-200"
: project.status === "completed"
? "bg-green-100 text-green-800 hover:bg-green-200"
: ""
}
>
{project.status === "draft"
? "Rascunho"
: project.status === "processing"
? "Processando"
: project.status === "error"
? "Erro"
: "Concluído"}
</Badge>
</div>

{project.client && (
<div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
<Users className="h-3 w-3" />
<span>{project.client}</span>
</div>
)}

{project.category && (
<div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
<Archive className="h-3 w-3" />
<span>{project.category}</span>
</div>
)}

{project.description && (
<p className="text-sm text-muted-foreground mt-1">{project.description}</p>
)}
</div>
<Button
variant="ghost"
size="sm"
className="h-8 w-8 p-0 rounded-full hover:bg-muted"
onClick={toggleExpand}
>
{isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
</Button>
</div>
</CardHeader>

<CardContent className="space-y-4">
{project.status === "draft" && (
<div
className={cn(
"flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200",
isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30"
)}
onClick={handleUploadAreaClick}
onDrop={handleDrop}
onDragOver={handleDragOver}
onDragLeave={handleDragLeave}
>
<Upload className={cn(
"mb-2 transition-transform duration-300",
isDragging ? "scale-110 text-primary" : "text-muted-foreground"
)} />
<p className="text-sm font-medium text-center mb-1">
{isDragging ? "Solte os arquivos aqui" : "Arraste aqui seus arquivos de NFS-e"}
</p>
<p className="text-xs text-muted-foreground">Máximo de 50 arquivos por projeto</p>

<input
id={`attachments-${project.id}`}
ref={fileInputRef}
type="file"
multiple
onChange={handleInputChange}
className="hidden"
accept=".pdf,application/pdf"
/>
</div>
)}

{/* Lista de arquivos - versão compacta quando não expandido */}
{!isExpanded && project.files.length > 0 && (
<div className="space-y-2">
<div className="flex justify-between items-center">
<span className="text-sm font-medium">
{project.files.length} arquivo{project.files.length !== 1 ? 's' : ''}
</span>
<span className="text-xs text-muted-foreground">
{project.files.reduce((total, file) => total + file.size, 0) > 0
? formatFileSize(project.files.reduce((total, file) => total + file.size, 0))
: ''}
</span>
</div>

<div className="flex flex-wrap gap-1">
{project.files.slice(0, 3).map(file => (
<div key={file.id} className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md text-xs truncate max-w-[120px]">
<FileText className="h-3 w-3 flex-shrink-0" />
<span className="truncate">{file.name}</span>
</div>
))}
{project.files.length > 3 && (
<div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md text-xs">
+{project.files.length - 3} mais
</div>
)}
</div>
</div>
)}

{/* Ações principais */}
<div className="flex gap-2 pt-2">
{project.status === "draft" && project.files.length > 0 && (
<Button
onClick={() => startConversion(project.id)}
className="flex-1 transition-all duration-200 hover:shadow-sm"
>
<Send className="h-4 w-4 mr-2" />
Processar Arquivos
</Button>
)}

{project.status === "processing" && (
<Button
disabled
className="flex-1 bg-blue-600 hover:bg-blue-700"
>
<Loader2 className="h-4 w-4 mr-2 animate-spin" />
Processando...
</Button>
)}

{project.status === "error" && (
<Button
variant="outline"
onClick={() => {
setProjects(prev => prev.map(p =>
p.id === project.id
? { ...p, status: "draft" }
: p
));
}}
className="flex-1 transition-all duration-200 hover:shadow-sm"
>
Tentar Novamente
</Button>
)}

{project.status === "completed" && (
<Button
variant="outline"
onClick={() => {
const conversionData = JSON.parse(localStorage.getItem(`conversionData_${project.id}`) || '{}');
if (conversionData.zipId) {
const backendUrl = import.meta.env.VITE_DJANGO_BACKEND_URL;
window.open(`${backendUrl}/api/download-zip/${conversionData.zipId}/`, "_blank");
}
}}
className="flex-1 transition-all duration-200 hover:shadow-sm"
>
<Download className="h-4 w-4 mr-2" />
Baixar Resultados
</Button>
)}
</div>

{/* Conteúdo expandido - Detalhes do projeto */}
{isExpanded && (
<div className="pt-4 border-t space-y-4 animate-in fade-in-50 duration-300">
{/* Informações do projeto */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<span className="text-sm text-muted-foreground">Data de Criação:</span>
<p className="text-sm font-medium">{project.createdAt.toLocaleDateString()}</p>
</div>
<div>
<span className="text-sm text-muted-foreground">Total de Arquivos:</span>
<p className="text-sm font-medium">{project.files.length}</p>
</div>

{/* Informações de processamento */}
{(project.processingStartTime || project.processingEndTime || project.processingDuration) && (
<>
<div>
<span className="text-sm text-muted-foreground">Início do Processamento:</span>
<p className="text-sm font-medium">
{project.processingStartTime
? project.processingStartTime.toLocaleString()
: "Não registrado"}
</p>
</div>
<div>
<span className="text-sm text-muted-foreground">Término do Processamento:</span>
<p className="text-sm font-medium">
{project.processingEndTime
? project.processingEndTime.toLocaleString()
: "Em andamento"}
</p>
</div>
<div className="col-span-1 sm:col-span-2">
<span className="text-sm text-muted-foreground">Processamento:</span>
<p className="text-sm font-medium">
{project.processingDuration
? formatDuration(project.processingDuration)
: project.processingStartTime
? getElapsedTime(project.processingStartTime, project.processingEndTime)
: "Não iniciado"}
</p>
</div>
</>
)}
</div>

{/* Lista completa de arquivos */}
{project.files.length > 0 && (
<div>
<h4 className="font-medium mb-2 flex items-center gap-1">
<FileText className="h-4 w-4" />
Arquivos Incluídos
</h4>
<div className="border rounded-lg max-h-60 overflow-y-auto">
{project.files.map((file) => (
<div key={file.id} className="flex items-center justify-between p-3 border-b last:border-b-0 hover:bg-muted/30 transition-colors">
<div className="flex items-center gap-3 min-w-0">
<FileText className="h-5 w-5 text-primary flex-shrink-0" />
<div className="min-w-0">
<p className="font-medium truncate">{file.name}</p>
<p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
</div>
</div>

<div className="flex items-center gap-2 flex-shrink-0">
{file.status === "completed" && (
<CheckCircle className="h-5 w-5 text-green-500" />
)}
{file.status === "processing" && (
<div className="flex items-center gap-1 text-blue-600">
<Loader2 className="h-5 w-5 animate-spin" />
<span className="text-sm">Processando</span>
</div>
)}
{file.status === "error" && (
<Badge variant="destructive">Erro</Badge>
)}
{project.status === "draft" && (
<Button
size="sm"
variant="ghost"
onClick={() => setFileToRemove({ projectId: project.id, fileId: file.id })}
className="h-8 w-8 p-0 rounded-full hover:bg-destructive/10 hover:text-destructive"
>
<X className="h-4 w-4" />
</Button>
)}
</div>
</div>
))}
</div>
</div>
)}

{/* Ações adicionais */}
<div className="flex flex-wrap gap-2 pt-2">
<Button
variant="outline"
onClick={() => {
setProjects(prev => prev.map(p =>
p.id === project.id
? { ...p, files: [], status: "draft" }
: p
));
toast.success("Arquivos removidos do projeto!");
}}
className="flex-1 sm:flex-none transition-all duration-200 hover:shadow-sm"
>
<Trash2 className="h-4 w-4 mr-2" />
Limpar Arquivos
</Button>

{project.status !== "processing" && (
<Button
variant="outline"
onClick={() => {
setProjects(prev => prev.filter(p => p.id !== project.id));
setExpandedProjectId("");
toast.success("Projeto excluído!");
}}
className="flex-1 sm:flex-none text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200 hover:shadow-sm"
>
<Trash2 className="h-4 w-4 mr-2" />
Excluir Projeto
</Button>
)}
</div>
</div>
)}
</CardContent>
</Card>
);
};
const StatsPanel = () => {
const totalProjects = projects.length;
const completedProjects = projects.filter(p => p.status === "completed").length;
const processingProjects = projects.filter(p => p.status === "processing").length;
const totalFiles = projects.reduce((sum, p) => sum + p.files.length, 0);

return (
<Card className="mb-6 bg-white/90 backdrop-blur-sm border-slate-200">
<CardContent className="p-4">
<div className="flex justify-between items-center mb-3">
<h3 className="font-semibold flex items-center gap-2">
<BarChart3 className="h-5 w-5 text-slate-600" />
Estatísticas
</h3>
<Button
variant="ghost"
size="sm"
onClick={() => setStatsOpen(!statsOpen)}
>
{statsOpen ? "Ocultar" : "Mostrar"}
</Button>
</div>

{statsOpen && (
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
<div className="text-center p-3 bg-slate-50 rounded-lg">
<p className="text-2xl font-bold text-slate-800">{totalProjects}</p>
<p className="text-sm text-slate-600">Projetos</p>
</div>
<div className="text-center p-3 bg-slate-50 rounded-lg">
<p className="text-2xl font-bold text-green-600">{completedProjects}</p>
<p className="text-sm text-slate-600">Concluídos</p>
</div>
<div className="text-center p-3 bg-slate-50 rounded-lg">
<p className="text-2xl font-bold text-blue-600">{processingProjects}</p>
<p className="text-sm text-slate-600">Processando</p>
</div>
<div className="text-center p-3 bg-slate-50 rounded-lg">
<p className="text-2xl font-bold text-slate-800">{totalFiles}</p>
<p className="text-sm text-slate-600">Arquivos</p>
</div>
</div>
)}
</CardContent>
</Card>
);
};
return (
<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 relative overflow-hidden">
{/* Partículas de fundo suaves */}
<div
ref={containerRef}
className="absolute inset-0 overflow-hidden pointer-events-none"
>
<canvas
ref={canvasRef}
className="absolute inset-0"
/>
</div>

{/* Conteúdo principal */}
<div className="relative z-10 max-w-6xl mx-auto">
{/* Cabeçalho */}
<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
<div>
<h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
<Files className="h-7 w-7 text-blue-600" />

</h1>
<p className="text-slate-600 mt-1">
Organize seus clientes, inclua os arquivos e deixe o resto com o Alivee
</p>
</div>

<div className="flex gap-3">
<Button
variant="outline"
className="border-slate-300 text-slate-700 hover:bg-slate-100"
onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
>
{viewMode === "grid" ? "Lista" : "Grade"}
</Button>

<Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
<DialogTrigger asChild>
<Button className="bg-blue-600 hover:bg-blue-700">
<Plus className="w-4 h-4 mr-2" />
Novo Cliente
</Button>
</DialogTrigger>

<DialogContent className="sm:max-w-md">
<DialogHeader>
<DialogTitle className="flex items-center gap-2">
<FolderPlus className="h-5 w-5 text-blue-600" />
Criar Novo Cliente
</DialogTitle>
<DialogDescription>
Crie um novo cliente para organizar e processar seus arquivos PDF.
</DialogDescription>
</DialogHeader>

<div className="space-y-4 py-2">
<div className="space-y-2">
<Label htmlFor="projectName">Nome do Projeto</Label>
<Input
id="projectName"
placeholder="Ex: Faturas Q3 2023"
value={newProjectName}
onChange={(e) => setNewProjectName(e.target.value)}
className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
/>
</div>

<div className="space-y-2">
<Label htmlFor="projectClient">Cliente (opcional)</Label>
<Input
id="projectClient"
placeholder="Nome do cliente"
value={newProjectClient}
onChange={(e) => setNewProjectClient(e.target.value)}
className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
/>
</div>

<div className="space-y-2">
<Label htmlFor="projectCategory">Categoria (opcional)</Label>
<Input
id="projectCategory"
placeholder="Ex: Faturas, Contratos"
value={newProjectCategory}
onChange={(e) => setNewProjectCategory(e.target.value)}
className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
/>
</div>

<div className="space-y-2">
<Label htmlFor="projectDescription">Descrição (opcional)</Label>
<Input
id="projectDescription"
placeholder="Descrição do projeto..."
value={newProjectDescription}
onChange={(e) => setNewProjectDescription(e.target.value)}
className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
/>
</div>

<Button
onClick={createNewProject}
className="w-full mt-2 bg-blue-600 hover:bg-blue-700"
disabled={!newProjectName.trim()}
>
Criar Projeto
</Button>
</div>
</DialogContent>
</Dialog>
</div>
</div>

{/* Painel de estatísticas */}
<StatsPanel />

{/* Lista de Projetos */}
{projects.length > 0 ? (
<div className={cn(
"gap-6",
viewMode === "grid"
? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
: "space-y-4"
)}>
{projects.map((project) => (
<ProjectCard
key={project.id}
project={project}
onFileSelect={handleFileSelect}
/>
))}
</div>
) : (
/* Estado vazio */
<Card className="border-dashed border-slate-300 bg-white/80 backdrop-blur-sm">
<CardContent className="flex flex-col items-center justify-center py-12">
<div className="rounded-full bg-blue-100 p-4 mb-4">
<FolderPlus className="w-10 h-10 text-blue-600" />
</div>
<h3 className="text-xl font-semibold mb-2 text-slate-800">Nenhum cliente criado</h3>
<p className="text-slate-600 text-center mb-6 max-w-md">
Comece a organizar e processar seus arquivos PDF criando seu primeiro cliente.
</p>

<Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
<DialogTrigger asChild>
<Button className="bg-blue-600 hover:bg-blue-700">
<Plus className="w-4 h-4 mr-2" />
Criar Primeiro Cliente
</Button>
</DialogTrigger>
</Dialog>
</CardContent>
</Card>
)}

{/* Diálogo de confirmação para remover arquivo */}
<Dialog open={!!fileToRemove} onOpenChange={(open) => !open && setFileToRemove(null)}>
<DialogContent className="sm:max-w-md">
<DialogHeader>
<DialogTitle className="flex items-center gap-2">
<Trash2 className="h-5 w-5 text-red-600" />
Remover Arquivo
</DialogTitle>
<DialogDescription>
Tem certeza que deseja remover este arquivo do projeto? Esta ação não pode ser desfeita.
</DialogDescription>
</DialogHeader>

<div className="flex justify-end gap-2 mt-4">
<Button
variant="outline"
onClick={() => setFileToRemove(null)}
className="transition-all duration-200 hover:shadow-sm"
>
Cancelar
</Button>
<Button
variant="destructive"
onClick={() => {
if (fileToRemove) {
removeFile(fileToRemove.projectId, fileToRemove.fileId);
setFileToRemove(null);
}
}}
className="transition-all duration-200 hover:shadow-sm"
>
Remover
</Button>
</div>
</DialogContent>
</Dialog>
</div>
</div>
);
};
export default FileFlowManager;