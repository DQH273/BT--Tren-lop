import {Row, Col, Table, Nav, NavLink, Alert} from 'react-bootstrap';

function Bai2() {
  return (
    <div>
    <Row>
        <Col md='3'>
        <Alert variant='primary'>
            <Nav className='flex-column'>
            <NavLink href='#samsung'>Sam sung</NavLink>
            <NavLink href='#iphone'>Iphone</NavLink>
            <NavLink href='#oppo'>Oppo</NavLink>
        </Nav>
        </Alert>
        </Col>
        <Col md='9'>
        <Table variant='primary' bordered striped hover>
        <thead>
            <tr>
                <th>STT</th>
                <th>Ho va ten</th>
                <th>Gioi tinh</th>
                <th>Diem</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>To An An</td>
                <td>Nam</td>
                <td>7</td>
            </tr>
            <tr>
                <td>2</td>
                <td>To An An</td>
                <td>Nu</td>
                <td>8</td>
            </tr>
            <tr>
                <td>3</td>
                <td>To An Anh</td>
                <td>Nam</td>
                <td>7</td>
            </tr>
        </tbody>
        </Table>
        </Col>
    </Row>
    </div>
  )
}

export default Bai2