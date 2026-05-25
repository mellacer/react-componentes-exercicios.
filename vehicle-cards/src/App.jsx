import './App.css'
import Carro from './components/Carro/Carro'
import Moto from './components/Moto/Moto'

function App() {

  return (
    <>
      <h1>Veiculos a venda</h1>

      <h2>Motos Disponíveis</h2>

      <div className="carousel">
        <Moto src="https://www.motoo.com.br/fotos/2025/9/960_720/honda_cg-160_2026_1_01092025_65291_960_720.jpg" alt="Honda CG 160" nome="CG 160 Fan" marca="Honda" modelo="CG 160" ano="2022" valor="R$ 12.500" />
        
        <Moto src="https://cdn.autopapo.com.br/box/uploads/2017/12/04172327/fazer250abs_ge1297-1918x1280.jpg" alt="Yamaha Fazer 250" nome="Fazer 250 ABS" marca="Yamaha" modelo="Fazer 250" ano="2023" valor="R$ 18.000" />
        
        <Moto src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEias6Wx42khFOcOgj3yvEnkY3kyAwnlR0tQT3k4N6uYfMTHnd_t9nRUmGUDq6pBSTlARreBD455VZnOUVo15S7V_edVve2kAKTR9GMrjeUSdfQl9Nvk7ZcQgMXZ3cyEOVkDRHKp9EaZ_eDX/s600/Honda-Biz-2021+%252834%2529.jpg" alt="Honda Biz 125" nome="Biz 125 EX" marca="Honda" modelo="Biz 125" ano="2021" valor="R$ 10.000" />
        
        <Moto src="https://ofnews.vn/stores/news_dataimages/duchuy/072017/16/15/yamaha-mt-03-naked-bike-300cc-danh-cho-nguoi-moi-choi-56-.7999.jpg" alt="Yamaha MT-03" nome="MT-03 Naked" marca="Yamaha" modelo="MT-03" ano="2022" valor="R$ 28.000" />
        
        <Moto src="https://wallpaperaccess.com/full/1902975.jpg" alt="Kawasaki Ninja 400" nome="Ninja 400 Sport" marca="Kawasaki" modelo="Ninja 400" ano="2023" valor="R$ 35.000" />
        
        <Moto src="https://www.motoo.com.br/fotos/2017/6/960_720/honda_xre-300_2017_1_07062017_1347_960_720.jpg" alt="Honda XRE 300" nome="XRE 300 Adventure" marca="Honda" modelo="XRE 300" ano="2022" valor="R$ 27.000" />
        
        <Moto src="https://motoblend.com.br/wp-content/uploads/2023/09/yamaha-lander-250-abs-2023-bege-lateral-direita.jpg" alt="Yamaha Lander 250" nome="Lander 250 Trail" marca="Yamaha" modelo="Lander 250" ano="2021" valor="R$ 22.000" />
        
        <Moto src="https://cdn.motor1.com/images/mgl/eAwRp/s1/prueba-bmw-g-310-r-2018.jpg" alt="BMW G 310 R" nome="G 310 R Street" marca="BMW" modelo="G 310 R" ano="2023" valor="R$ 30.000" />
        
        <Moto src="https://farm8.staticflickr.com/7818/46822447002_4954b6aaa0_h.jpg" alt="Honda CB 500F" nome="CB 500F Sport" marca="Honda" modelo="CB 500F" ano="2022" valor="R$ 40.000" />
        
        <Moto src="https://cdn2.yamaha-motor.eu/prod/product-assets/2023/YZF-R320/2023-Yamaha-YZF-R320-EU-Detail-011-03.jpg" alt="Yamaha R3" nome="R3 Racing" marca="Yamaha" modelo="R3" ano="2023" valor="R$ 33.000" />
      </div>

      <h2>Carros Disponíveis</h2>

      <div className="carousel">
        <Carro src="https://3.bp.blogspot.com/-h9eZQaBDKGA/WF_T-aDJiSI/AAAAAAACgP0/MB7o3_zAX-ASBpxq-ZtNtzKnOssCpzO8gCLcB/s1600/Fiat-Uno-2017%2B%25289%2529.JPG" alt="Fiat Uno" nome="Uno Attractive" marca="Fiat" modelo="Uno" ano="2015" valor="R$ 25.000" />
        
        <Carro src="https://http2.mlstatic.com/D_NQ_NP_691186-MLA43344439397_092020-W.jpg" alt="Volkswagen Gol" nome="Gol Trend" marca="Volkswagen" modelo="Gol" ano="2018" valor="R$ 35.000" />
        
        <Carro src="https://garagem360.com.br/wp-content/uploads/2022/09/Novo-Onix-Plus-Premier-1.jpg" alt="Chevrolet Onix" nome="Onix LT" marca="Chevrolet" modelo="Onix" ano="2020" valor="R$ 50.000" />
        
        <Carro src="https://www.autoo.com.br/fotos/2018/12/1280_960/hyundai_hb20_2018_1_28122018_11458_1280_960.jpg" alt="Hyundai HB20" nome="HB20 Comfort" marca="Hyundai" modelo="HB20" ano="2019" valor="R$ 48.000" />
        
        <Carro src="https://2.bp.blogspot.com/-iGSEs-0ZCQg/XAM6_gO2kJI/AAAAAAAAOK4/uQyysI75-wwTovZtkJEXvzv73M_SLa7qgCLcBGAs/s1600/Toyota-Corolla-XEi-2019.JPG" alt="Toyota Corolla" nome="Corolla XEI" marca="Toyota" modelo="Corolla" ano="2022" valor="R$ 120.000" />
        
        <Carro src="https://images.hgmsites.net/hug/2020-honda-civic-sdn_100734997_h.jpg" alt="Honda Civic" nome="Civic EX" marca="Honda" modelo="Civic" ano="2021" valor="R$ 110.000" />
        
        <Carro src="https://img.olx.com.br/images/35/351528534407767.webp" alt="Ford Ka" nome="Ka SE" marca="Ford" modelo="Ka" ano="2017" valor="R$ 30.000" />
        
        <Carro src="https://www.webmotors.com.br/wp-content/uploads/2022/08/25200030/Renault-Kwid-Zen-1.0-SCe-Flex-0477-scaled-e1661954263615.jpg" alt="Renault Kwid" nome="Kwid Zen" marca="Renault" modelo="Kwid" ano="2021" valor="R$ 40.000" />
        
        <Carro src="https://www.motortrend.com/uploads/sites/5/2017/05/2017-Jeep-Renegade-Sport-4x4-front-three-quarter-in-motion-17-e1496778296801.jpg?fit=around|875:492" alt="Jeep Renegade" nome="Renegade Sport" marca="Jeep" modelo="Renegade" ano="2022" valor="R$ 95.000" />
        
        <Carro src="https://p2.trrsf.com/image/fget/cf/774/0/images.terra.com/2024/08/13/nissan-versa-exclusive-2025-1hv2rxo0n1dgl.jpg" alt="Nissan Versa" nome="Versa Sense" marca="Nissan" modelo="Versa" ano="2020" valor="R$ 55.000" />
      </div>
    </>
  )
}

export default App
