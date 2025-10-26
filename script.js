document.addEventListener("DOMContentLoaded", function() {
    const canvas = document.getElementById('businessCardCanvas');
    const ctx = canvas.getContext('2d');
    const image = new Image();
    image.src = 'FN_Business_Permit.png';

    image.onload = function() {
        canvas.width = image.width;
        canvas.height = image.height;
        updateIDCard(); 
    };

    image.onerror = function() {
        console.error("Failed to load background image");
    };

    document.getElementById('copyBtn').addEventListener('click', function() {
        updateIDCard();
        canvas.toBlob(function(blob) {
            const item = new ClipboardItem({ 'image/png': blob });
            navigator.clipboard.write([item]).then(
                function() { console.log('Image copied to clipboard'); },
                function(err) { console.error('Error copying image: ', err); }
            );
        });
    });


    document.getElementById('businessCardForm').addEventListener('input', updateIDCard);


    function updateIDCard() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

        const shopName = document.getElementById('shopName').value;
        const signature = document.getElementById('signature').value;
        const title = document.getElementById('title').value;
        const date = document.getElementById('date').value;

        ctx.font = '120px Arizonia';
        ctx.fillStyle = "darkred";
        ctx.textAlign = 'center';

        ctx.fillText(shopName, 1000, 1000);

        ctx.font = '48px Arizonia';
        ctx.fillStyle = "black";
        ctx.fillText(signature, 650, 1230);


        ctx.font = '24px Montserrat';
        ctx.fillStyle = "black";

        ctx.fillText(title, 650, 1260);
        ctx.fillText("Date", 1350, 1260)

        ctx.font = '48px Arizonia';

        ctx.fillText(date, 1350, 1230);

        ctx.font = '48px Montserrat';
        
        ctx.fillText("Fire Nation Business Permit", 1000, 1070);
    }

    document.getElementById('downloadBtn').addEventListener('click', function() {
        updateIDCard();
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'FN_Business_Permit.png';
        link.click();
    });

});