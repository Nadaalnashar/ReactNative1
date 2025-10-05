import { Text } from 'react-native';

function Title(props) {
  return (
    <Text style={{ color: 'white', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 20 }}>
      {props.title}
    </Text>
  );
}
export default Title;