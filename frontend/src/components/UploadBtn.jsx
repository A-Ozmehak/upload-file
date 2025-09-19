import React, { useRef, useState } from 'react';

function UploadBtn() {
    const fileInputRef = useRef();
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [progressList, setProgressList] = useState([]);
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (event) => {
        setErrorMsg('');
        setSuccessMsg('');
        setProgressList([]);
        setUploading(false);
        const files = event.target.files;
        if (files.length === 0) return;

        setUploading(true);
        let completed = 0;
        let uploadedFiles = [];
        let errors = [];
        let newProgressList = Array.from(files).map(file => ({ name: file.name, percent: 0, status: 'uploading' }));
        setProgressList(newProgressList);

        Array.from(files).forEach((file, idx) => {
            const formData = new FormData();
            formData.append('file', file);
            const xhr = new XMLHttpRequest();
            xhr.open('POST', 'http://localhost:5000/upload', true);

            xhr.upload.onprogress = (e) => {
                if (e.lengthComputable) {
                    const percent = Math.round((e.loaded / e.total) * 100);
                    setProgressList(prev => {
                        const updated = [...prev];
                        updated[idx] = { ...updated[idx], percent };
                        return updated;
                    });
                }
            };

            xhr.onload = function () {
                completed++;
                if (xhr.status === 200) {
                    try {
                        const data = JSON.parse(xhr.responseText);
                        uploadedFiles.push(data.filename);
                        setProgressList(prev => {
                            const updated = [...prev];
                            updated[idx] = { ...updated[idx], percent: 100, status: 'done' };
                            return updated;
                        });
                    } catch (e) {
                        errors.push(`${file.name}: Invalid server response`);
                        setProgressList(prev => {
                            const updated = [...prev];
                            updated[idx] = { ...updated[idx], status: 'error' };
                            return updated;
                        });
                    }
                } else {
                    try {
                        const data = JSON.parse(xhr.responseText);
                        errors.push(`${file.name}: ${data.error || 'Upload failed'}`);
                    } catch (e) {
                        errors.push(`${file.name}: Invalid file type or server error.`);
                    }
                    setProgressList(prev => {
                        const updated = [...prev];
                        updated[idx] = { ...updated[idx], status: 'error' };
                        return updated;
                    });
                }
                if (completed === files.length) {
                    setUploading(false);
                    if (uploadedFiles.length > 0) {
                        const decodedNames = uploadedFiles.map(name => decodeURIComponent(name));
                        setSuccessMsg(`Uploaded: ${decodedNames.join(', ')}`);
                    }
                    if (errors.length > 0) {
                        setErrorMsg(errors.join(' | '));
                    }
                    setTimeout(() => {
                         window.location.reload();
                    }, 1500);
                }
            };

            xhr.onerror = function () {
                completed++;
                errors.push(`${file.name}: Network error`);
                setProgressList(prev => {
                    const updated = [...prev];
                    updated[idx] = { ...updated[idx], status: 'error' };
                    return updated;
                });
                if (completed === files.length) {
                    setUploading(false);
                    if (uploadedFiles.length > 0) {
                        const decodedNames = uploadedFiles.map(name => decodeURIComponent(name));
                        setSuccessMsg(`Uploaded: ${decodedNames.join(', ')}`);
                    }
                    if (errors.length > 0) {
                        setErrorMsg(errors.join(' | '));
                    }
                    setTimeout(() => {
                        window.location.reload();
                    }, 1500);
                }
            };

            xhr.send(formData);
        });
    };

    return (
        <div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                multiple
            />
            <button onClick={() => fileInputRef.current.click()}>
                Upload File
            </button>
            {uploading && progressList.length > 0 && (
                <div style={{ marginTop: '0.5rem', width: '100%' }}>
                    {progressList.map((file, idx) => (
                        <div key={file.name} style={{ marginBottom: '0.5rem' }}>
                            <div style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>{file.name}</div>
                            <div style={{
                                height: '10px',
                                background: '#eee',
                                borderRadius: '5px',
                                overflow: 'hidden',
                                width: '100%'
                            }}>
                                <div style={{
                                    width: `${file.percent}%`,
                                    height: '100%',
                                    background: file.status === 'error' ? '#f44336' : '#4caf50',
                                    transition: 'width 0.2s'
                                }} />
                            </div>
                            <div style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>
                                {file.status === 'error' ? 'Error' : `${file.percent}%`}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {errorMsg && (
                <div style={{ color: 'red', marginTop: '0.5rem' }}>{errorMsg}</div>
            )}
            {successMsg && (
                <div style={{ color: 'green', marginTop: '0.5rem' }}>{successMsg}</div>
            )}
        </div>
    );
}

export default UploadBtn;
