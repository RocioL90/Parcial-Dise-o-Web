const baseUrl = 'https://jsonplaceholder.typicode.com/photos';


function getObjects() {
    fetch(baseUrl)
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('photosBody');
            tbody.innerHTML = ''; 
            data.slice(0, 20).forEach(photo => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${photo.id}</td>
                    <td>${photo.title}</td>
                    <td><a href="${photo.url}" target="_blank">${photo.url}</a></td>
                    <td><img src="${photo.thumbnailUrl}" alt="thumbnail" /></td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => alert('Error al cargar fotos: ' + error));
}


function addObject() {
    const title = document.getElementById('photoTitle').value;
    const url = document.getElementById('photoUrl').value;
    const thumbnailUrl = document.getElementById('photoThumbnailUrl').value;

    const newPhoto = {
        title,
        url,
        thumbnailUrl,
        albumId: 1 
    };

    fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPhoto)
    })
        .then(response => response.json())
        .then(data => {
            alert('Foto agregada con ID: ' + data.id);
            getObjects(); 
        })
        .catch(error => alert('Error al agregar foto: ' + error));
}


function modifyObject() {
    const id = document.getElementById('photoId').value;
    if (!id) return alert('Ingrese el ID para modificar');

    const title = document.getElementById('photoTitle').value;
    const url = document.getElementById('photoUrl').value;
    const thumbnailUrl = document.getElementById('photoThumbnailUrl').value;

    const updatedPhoto = {
        id: Number(id),
        title,
        url,
        thumbnailUrl,
        albumId: 1
    };

    fetch(`${baseUrl}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPhoto)
    })
        .then(response => response.json())
        .then(data => {
            alert('Foto modificada con ID: ' + data.id);
            getObjects();
        })
        .catch(error => alert('Error al modificar foto: ' + error));
}


function removeObject() {
    const id = document.getElementById('photoId').value;
    if (!id) return alert('Ingrese el ID para eliminar');

    fetch(`${baseUrl}/${id}`, {
        method: 'DELETE'
    })
        .then(response => {
            if (response.ok) {
                alert('Foto eliminada ID: ' + id);
                getObjects();
            } else {
                alert('Error al eliminar la foto');
            }
        })
        .catch(error => alert('Error al eliminar foto: ' + error));
}
