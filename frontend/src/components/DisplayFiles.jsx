import React, { useEffect, useState } from 'react';

function DisplayFiles() {
	const [files, setFiles] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		// Fetch the list of uploaded files from backend
		fetch('http://localhost:5000/files')
			.then(response => {
				if (!response.ok) throw new Error('Network response was not ok');
				return response.json();
			})
			.then(data => {
				setFiles(data.files || []);
				setLoading(false);
			})
			.catch(err => {
				setError(err.message);
				setLoading(false);
			});
	}, []);

	if (loading) return <div>Loading files...</div>;
	if (error) return <div>Error: {error}</div>;

		// Helper to get icon based on file extension
		const getIcon = (filename) => {
			const ext = filename.split('.').pop().toLowerCase();
			if (ext === 'pdf') return '📄';
			if (ext === 'png') return '🖼️';
			if (ext === 'jpg' || ext === 'jpeg') return '🖼️';
			return '📁';
		};

		return (
			<div>
				<h2>Uploaded Files</h2>
				{files.length === 0 ? (
					<div>No files uploaded yet.</div>
				) : (
					<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
						{files.map((file) => {
							const displayName = decodeURIComponent(file.filename);
							return (
								<button
									key={file.filename}
									style={{
										display: 'flex',
										flexDirection: 'column',
										alignItems: 'center',
										padding: '0.4rem',
										border: '1px solid #ccc',
										borderRadius: '6px',
										cursor: 'pointer',
										minWidth: '30px',
										maxWidth: '120px',
										fontSize: '0.8rem',
									}}
									onClick={() => {
										window.location.href = `http://localhost:5000/files/${encodeURIComponent(file.filename)}`;
									}}
								>
									<span style={{ fontSize: '2rem' }}>{getIcon(file.filename)}</span>
									<span style={{ marginTop: '0.3rem', wordBreak: 'break-all' }}>{displayName}</span>
									<span style={{ marginTop: '0.2rem', color: '#555', fontSize: '0.75rem' }}>
										{typeof file.size === 'number' && !isNaN(file.size)
											? file.size >= 1024 * 1024
												? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
												: `${(file.size / 1024).toFixed(1)} KB`
											: 'Okänd storlek'}
									</span>
								</button>
							);
						})}
					</div>
				)}
			</div>
		);
}

export default DisplayFiles;
