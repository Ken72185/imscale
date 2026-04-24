(function(){
    const input = document.getElementById('imageUrl');
    const btn = document.getElementById('processBtn');
    const loading = document.getElementById('loadingSection');
    const result = document.getElementById('resultSection');
    const error = document.getElementById('errorSection');
    const img = document.getElementById('upscaledImage');
    const link = document.getElementById('downloadLink');
    const errText = document.getElementById('errorText');
    const urlBox = document.getElementById('urlResultDisplay');
    
    function hideAll(){
        loading.classList.add('hidden');
        result.classList.add('hidden');
        error.classList.add('hidden');
    }
    
    function showError(msg){
        errText.innerText = msg;
        error.classList.remove('hidden');
        loading.classList.add('hidden');
    }
    
    async function upscale(url){
        if(!url){
            showError('url tidak boleh kosong');
            return;
        }
        try{
            new URL(url);
        }catch{
            showError('url tidak valid');
            return;
        }
        
        hideAll();
        loading.classList.remove('hidden');
        
        try{
            const encoded = encodeURIComponent(url);
            const apiUrl = 'https://api-faa.my.id/faa/hdv4?image=' + encoded;
            
            const response = await fetch(apiUrl);
            if(!response.ok) throw new Error('HTTP ' + response.status);
            
            const json = await response.json();
            
            if(!json.status) throw new Error('API error');
            
            const resultUrl = json.result?.image_upscaled;
            
            if(!resultUrl) throw new Error('gagal dapat url hasil');
            
            loading.classList.add('hidden');
            
            img.src = resultUrl;
            link.href = resultUrl;
            link.download = 'satriahd-' + Date.now() + '.jpg';
            urlBox.innerText = resultUrl;
            
            result.classList.remove('hidden');
            
        }catch(e){
            loading.classList.add('hidden');
            showError('gagal: ' + e.message);
        }
    }
    
    btn.onclick = function(){
        upscale(input.value.trim());
    };
    
    input.onkeypress = function(e){
        if(e.key === 'Enter'){
            upscale(input.value.trim());
        }
    };
})();