import { Statistic, Row, Col } from "antd";


export default function SystemHealth() {
    return(
        <Row gutter={16}>
            <Col span={8}><Statistic title="Uptime" value="99.9%"/></Col>
              <Col span={8}><Statistic title="Latency" value="120ms"/></Col>
                <Col span={8}><Statistic title="Errors" value={2}/></Col>
        </Row>
    )
}