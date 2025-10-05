import { Text,View } from 'react-native'

function Lang(props) {
  return (
    <>
   
      
          <View style={{flexDirection:"row", justifyContent:"space-between", margin:10}}>
      
      
      <Text style={{flexDirection:"column", color:"white"}}>{props.info}</Text>

      
      <View style={{flexDirection:"column", borderRadius: 10, backgroundColor: '#444', height: 12, width: 100}}>
        
        <View style={{backgroundColor: "orange", width: `${props.width}%`, height: '100%', borderRadius: 10}}>
        </View>
      </View>
        </View>
    </>
  );
}
export default Lang;
