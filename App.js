import { Image,SafeAreaView,View ,Text,ScrollView, Pressable} from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import Info from './component/info';
import Bar from './component/bar';
import Lang from './component/lang';
import Title from './component/title';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';

import { downloadCV } from './downloadCV.js';

function Mob() {
  return (

    <SafeAreaView >
    <ScrollView>

    <View style={{   backgroundColor:"black"}}>
      <View style={{alignItems: 'center',  gap: 10}}>
      <Image style={{marginTop:20, width: 100, height: 100, borderRadius: '50%' }} source={require('./assets/myphoto.jpg')} />
    <Text style={{ color:"white",fontWeight: 'bold' ,fontSize:22}}> Nada Alnashar</Text>
    <Text style={{ color: 'gray' }}> Front-end developer</Text>
    <View style={{ flexDirection: 'row' ,gap:10,marginTop:10}}>
    <Entypo name="facebook-with-circle" size={24} color="orange" />
    <Entypo name="twitter-with-circle" size={24} color="orange" />
    <Entypo name="linkedin-with-circle" size={24} color="orange" />
    </View>
    </View>

<Bar/>

    <Info info="age" ans="30"/>
    <Info info="Residence" ans="Giza"/>
    <Info info="Freelancer" ans="Available"/>
    <Info info="Address" ans="Giza"/>

<Bar/>


    <Title title={"Languages"}/>
    <Lang info="Arabic"  width={100}/>
    <Lang info="English"  width={70}/>
    <Lang info="French"  width={30}/>
    <Lang info="Spanish"  width={20}/>

    <Bar/>


    <Title title={"Skills"}/>
    <Lang info="JavaScript"  width={100}/>
    <Lang info="HTML"  width={70}/>
    <Lang info="Node.js"  width={70}/>
    <Lang info="CSS"  width={80}/>


    <Bar/>


    <Title title={"Extra Skills"}/>
    <View style={{flexDirection:"row", gap:10 ,marginTop:10}}>
    <FontAwesome name="rocket" size={24} color="orange" />
    <Info info="Bootstrap, React-Bootstrap"  />
    </View>
    <View style={{flexDirection:"row", gap:10}}>
    <FontAwesome name="diamond" size={24} color="orange" />
    <Info info="Flutter, Flutter-Awesome"  />
    </View>
    <View style={{flexDirection:"row", gap:10}}>
    <Entypo name="code" size={24} color="orange" />
    <Info info="ReactJS"  />
    </View>
    <View style={{flexDirection:"row", gap:10}}>
    <AntDesign name="github" size={24} color="orange" />
    <Info info="Git-GitHub"  />
    </View>



     <Bar/>
     <Pressable onPress={downloadCV} style={{ backgroundColor: 'orange', padding: 10, borderRadius: 5 ,width:"50%", alignSelf:"center", marginBottom:20}} >
       <Text style={{ color: 'white' ,textAlign:"center"}}>Download CV</Text>
     </Pressable>
    </View>
    
    </ScrollView>
    </SafeAreaView>
  );
}
export default Mob;
