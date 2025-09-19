import React, { useRef, useState } from 'react';

function UploadBtn() {
    const fileInputRef = useRef();
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const handleFileChange = (event) => {
        setErrorMsg('');
        setSuccessMsg('');
        const files = event.target.files;
        if (files.length === 0) return;

        let uploadedFiles = [];
        let errors = [];
        let completed = 0;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const formData = new FormData();
            formData.append('file', file);

            fetch('http://localhost:5000/upload', {
                method: 'POST',
                body: formData,
            })
                .then(async response => {
                    let data;
                    try {
                        data = await response.json();
                    } catch (e) {
                        errors.push(`${file.name}: Invalid file type`);
                        return;
                    }
                    if (!response.ok) {
                        errors.push(`${file.name}: ${data.error || 'Upload failed'}`);
                    } else {
                        uploadedFiles.push(data.filename);
                    }
                })
                .catch(error => {
                    errors.push(`${file.name}: Upload failed`);
                })
                .finally(() => {
                    completed++;
                    if (completed === files.length) {
                        if (uploadedFiles.length > 0) {
                            setSuccessMsg(`Uploaded: ${uploadedFiles.join(', ')}`);
                        }
                        if (errors.length > 0) {
                            setErrorMsg(errors.join(' | '));
                        }
                        setTimeout(() => {
                            window.location.reload();
                        }, 1500);
                    }
                });
        }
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
