import { Row, Col, Card } from "antd";
import StatsCards from "../Widgets/StatsCards";
import RevenueChart from "../Widgets/RevenueChart";
import TrafficPie from "../Widgets/TrafficPie";
import Connect from "../assets/Connecting.json";
import Growth from "../assets/Growth.json";
import Marketing from "../assets/Marketing.json";
import Convert from "../assets/Funnel Hero Animation.json";
import RecentTransaction from "../Widgets/RecentTransaction";
import TopUsers from "../Widgets/TopUsers";
import TodoList from "../Widgets/TodoList";
import NotifyFeed from "../Widgets/NotifyFeed";
import SalesByRegion from "../Widgets/SalesByRegion";
import ConversionFunnel from "../Widgets/ConversionFunnel";
import SystemHealth from "../Widgets/SystemHealth";
import GoalsProgress from "../Widgets/GoalsProgress";


export default function Overview(){
    return (
        <div>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} md={6}><StatsCards title="Revenue" value="$12,450" subtitle="Monthly" emoji={Growth} isLottie={true}/></Col>
                    <Col xs={24} sm={12} md={6}><StatsCards title="Users" value="3,500" subtitle="Active" emoji={Connect} isLottie={true}/></Col>
                        <Col xs={24} sm={12} md={6}><StatsCards title="Growth" value="12.6%" subtitle="vs last month"  emoji={Marketing} isLottie={true}/></Col>
                            <Col xs={24} sm={12} md={6}><StatsCards title="Conversion" value="4.8%" subtitle="Avg" emoji={Convert} isLottie={true}/></Col>
            </Row>

            <Row gutter={[16, 16]} style={{marginTop: 16}}>
                <Col xs={24} lg={16}><Card><div data-aos="fade-up"><RevenueChart/></div></Card></Col>
                <Col xs={24} lg={8}><Card><div data-aos="fade-up" data-aos-delay="80"><TrafficPie/></div></Card></Col>
            </Row>

            <Row gutter={[16, 16]} style={{marginTop: 16}}>
                <Col xs={24} md={12} lg={8}><Card title="Recent Transaction"><div  data-aos="fade-up"><RecentTransaction/></div>  </Card></Col>
                    <Col xs={24} md={12} lg={8}><Card title="Top Active Users"><div  data-aos="fade-up"><TopUsers/></div>   </Card></Col>
                        <Col xs={24} md={12} lg={8}><Card title="Todo List"><div  data-aos="fade-up"><TodoList/></div>   </Card></Col>
            </Row>

             <Row gutter={[16, 16]} style={{marginTop: 16}}>
                <Col xs={24} md={12} lg={8}><Card title="Notifications"><div  data-aos="fade-up"><NotifyFeed/></div>  </Card></Col>
                    <Col xs={24} md={12} lg={8}><Card title="Sales By Region"><div  data-aos="fade-up"><SalesByRegion/></div>   </Card></Col>
                        <Col xs={24} md={12} lg={8}><Card title="Conversion Funnel"><div  data-aos="fade-up"><ConversionFunnel/></div>   </Card></Col>
            </Row>

               <Row gutter={[16, 16]} style={{marginTop: 16}}>
                <Col xs={24} md={12} lg={8}><Card title="System Health"><div  data-aos="fade-up"><SystemHealth/></div>  </Card></Col>
                    <Col xs={24} md={12} lg={8}><Card title="Goals"><div  data-aos="fade-up"><GoalsProgress/></div>   </Card></Col>
            </Row>
        </div>
    )
}