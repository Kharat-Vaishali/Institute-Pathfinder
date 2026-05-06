import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getDocuments, setDocuments, StudentDoc } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileUp, FileText, Trash2 } from 'lucide-react';

export default function UserResume() {
  const { user } = useAuth();
  const [documents, setLocal] = useState(() => getDocuments().filter(d => d.studentId === user?.id));
  const [fileName, setFileName] = useState('');

  const handleUpload = () => {
    if (!user || !fileName.trim()) return;
    const allDocs = getDocuments();
    const newDoc: StudentDoc = {
      id: `doc-${Date.now()}`,
      studentId: user.id,
      studentName: user.name,
      fileName: fileName.trim(),
      type: 'Resume',
      uploadDate: new Date().toISOString().split('T')[0],
    };
    allDocs.push(newDoc);
    setDocuments(allDocs);
    setLocal(allDocs.filter(d => d.studentId === user.id));
    setFileName('');
  };

  const handleDelete = (docId: string) => {
    const allDocs = getDocuments().filter(d => d.id !== docId);
    setDocuments(allDocs);
    setLocal(allDocs.filter(d => d.studentId === user?.id));
  };

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">Upload Resume / Documents</h1>

      <div className="card-elevated p-6 mb-6">
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <Label>Document Name</Label>
            <Input
              value={fileName}
              onChange={e => setFileName(e.target.value)}
              placeholder="e.g. Resume_JohnDoe.pdf"
              className="mt-1"
            />
          </div>
          <Button onClick={handleUpload} disabled={!fileName.trim()}>
            <FileUp className="h-4 w-4 mr-2" /> Upload
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          This is a demo — enter a file name to simulate uploading a document.
        </p>
      </div>

      <div className="card-elevated">
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold text-foreground">My Documents</h2>
        </div>
        {documents.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No documents uploaded yet.</p>
        ) : (
          <div className="divide-y">
            {documents.map(doc => (
              <div key={doc.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{doc.fileName}</p>
                    <p className="text-xs text-muted-foreground">{doc.type} • {doc.uploadDate}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(doc.id)}>
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
