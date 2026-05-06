import { useState } from 'react';
import { getDocuments } from '@/data/mockData';

export default function AdminDocuments() {
  const [documents] = useState(() => getDocuments());

  return (
    <div className="p-6 max-w-7xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">Student Documents</h1>

      <div className="card-elevated">
        {documents.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No documents uploaded by students yet.</p>
        ) : (
          <table className="w-full text-sm table-zebra">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">Student</th>
                <th className="text-left p-3 font-medium text-muted-foreground">File Name</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Type</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Upload Date</th>
              </tr>
            </thead>
            <tbody>
              {documents.map(doc => (
                <tr key={doc.id}>
                  <td className="p-3 text-foreground font-medium">{doc.studentName}</td>
                  <td className="p-3 text-primary">{doc.fileName}</td>
                  <td className="p-3 text-muted-foreground">{doc.type}</td>
                  <td className="p-3 text-muted-foreground">{doc.uploadDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
