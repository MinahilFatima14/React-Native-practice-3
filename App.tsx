import React, { useRef } from 'react';
import {
  View,
  TouchableOpacity,
  // Animated,
  StyleSheet,
  Button,
  Text,
  // PanResponder,
} from 'react-native'
import Animated , {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';

const App = () => {

  // const scaleAnim = useRef(new Animated.Value(1)).current;
  // const opacityAnim = useRef(new Animated.Value(1)).current;
  // const panAnim = useRef(new Animated.ValueXY()).current;
  // const panResponder = useRef(
  //   PanResponder.create({
  //     onMoveShouldSetPanResponder: () => true,
  //     onPanResponderMove: Animated.event([null, {dx: panAnim.x, dy: panAnim.y}]),
  //     onPanResponderRelease: () => {
  //       Animated.spring(panAnim, {
  //         toValue: {x: 0, y: 0},
  //         useNativeDriver: true,
  //       }).start();
  //     },
  //   })
  // ).current;

//  const animateBox = () => {
//     Animated.parallel([
//       Animated.spring(scaleAnim, {
//         toValue: scaleAnim._value === 2 ? 2.5 : 2,
//         useNativeDriver: true,
//       }),
//       Animated.timing(opacityAnim, {
//         toValue: opacityAnim._value === 1 ? 0.3 : 1,
//         duration: 500,
//         useNativeDriver: true,
//       }),
      
//     ]).start();
//   };

  // return(
  //   <View style={styles.container}>
  //     <Animated.View 
  //       style={[
  //         styles.box,
  //         {
  //           // transform: [{ scale: scaleAnim }],
  //           // opacity: opacityAnim,
  //           transform: [{ translateX: panAnim.x},
  //             {translateY: panAnim.y}
  //           ],
  //         },
  //       ]}
  //       {...panResponder.panHandlers}
  //     />
  //     <TouchableOpacity style={styles.button} onPress={animateBox}>
  //       <Text style={styles.buttonText}>Animate</Text>
  //     </TouchableOpacity>
  //   </View>
  // )

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const startAnimation = () => {
    scale.value = scale.value === 1 ? withSpring(1.5) : withSpring(1);
  }

  return(
    <View style={styles.container}>
      <Animated.View style={[styles.box, animatedStyle]}/>
      <Button title="Animate" onPress={startAnimation}/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box:{
    width: 120,
    height: 120,
    backgroundColor: 'tomato',
    borderRadius: 20,
    marginBottom: 30,
  }, 
  // button:{
  //   backgroundColor: "#222",
  //   paddingHorizontal: 20,
  //   paddingVertical: 12,
  //   borderRadius: 10,
  // },
  // buttonText:{
  //   color: "#fff",
  //   fontSize: 16,
  // }
})