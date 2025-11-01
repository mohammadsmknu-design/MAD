document.querySelectorAll('.btnBeli').forEach(item=>{
    item.addEventListener('click',(e)=>{
        let parent=e.targer.parentNode.parentNode;
        
        let gambar=parent.querySelector('card-img-top').src;
        let harga=parent.querySelector('.harga').innerHTML;
        console.log('harga:${harga}');
    });
});