const kyQuanList = [
    {
        id: 1,
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg",
        alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi tại Quảng Ninh",
        width: 400,
        height: 215
    },
    {
        id: 2,
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg",
        alt: "Cửa hang và khu rừng nguyên sinh bên trong Hang Sơn Đoòng, Quảng Bình",
        width: 404,
        height: 215
    },
    {
        id: 3,
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg",
        alt: "Dòng thác Bản Giốc đổ trắng xóa giữa núi rừng Cao Bằng",
        width: 422,
        height: 215
    },
    {
        id: 4,
        ten: "Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg",
        alt: "Biển mây trên đỉnh núi Fansipan thuộc tỉnh Lào Cai",
        width: 400,
        height: 214
    },
    {
        id: 5,
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg",
        alt: "Chợ nổi và cảnh sinh hoạt sông nước ở Đồng bằng sông Cửu Long",
        width: 404,
        height: 214
    },
    {
        id: 6,
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg",
        alt: "Hệ thống thạch nhũ kỳ vĩ bên trong Động Phong Nha",
        width: 422,
        height: 214
    }
];

function createWonderCard(item) {
    const article = document.createElement("article");
    article.className = "the";

    const img = document.createElement("img");
    img.src = item.anh;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "the-noi-dung";

    const heading = document.createElement("h2");
    heading.textContent = `${item.id}. ${item.ten}`;

    const desc = document.createElement("p");
    desc.textContent = item.moTa;

    body.appendChild(heading);
    body.appendChild(desc);
    article.appendChild(img);
    article.appendChild(body);

    return article;
}

function renderKyQuan() {
    const grid = document.getElementById("luoi-ky-quan");
    if (!grid) {
        return;
    }

    const fragment = document.createDocumentFragment();
    kyQuanList.forEach(function (item) {
        fragment.appendChild(createWonderCard(item));
    });

    grid.textContent = "";
    grid.appendChild(fragment);
}

renderKyQuan();
