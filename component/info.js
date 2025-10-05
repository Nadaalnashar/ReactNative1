import { Text,View } from "react-native";


function Info(props) {
  return (
    <>

    <View style={{flexDirection:"row",justifyContent:"space-between", margin:10}}>
      <Text style={{flexDirection:"column", color:"white"}}> {props.info}</Text>
      <Text style={{flexDirection:"column", color:"white"}}>{props.ans}</Text>
      
   
      </View>
    </>

  )
}
export default Info;
