import { Image } from 'expo-image';
import { Platform, StyleSheet, View, Text, Button } from 'react-native';;
import { useEffect, useState } from 'react';

const colors = [
  { name: 'Red', value: 'red' },
  { name: 'Blue', value: 'blue' },
  { name: 'Green', value: 'green' },
  { name: 'Orange', value: 'orange' },
  { name: 'Purple', value: 'purple' },
];

  const images = [
  { source: require('@/assets/images/5713_1.jpg') },
  { source: require('@/assets/images/image1.jpg') },
  { source: require('@/assets/images/images.jpg') },
];

export default function HomeScreen() {
  const [index, setIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const [s, setS] = useState(0);
  const [m, setM] = useState(0);
  const [h, setH] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setS((prevS) => {
        if (prevS < 58) {
          return prevS + 1;
        } else {
          setM((prevM) => prevM + 1);
          return 0;
        }
      });
    }, 1000);
  }, []);

  const nextColor = () => {
    setIndex((prevIndex) => (prevIndex + 1) % colors.length);
  }

  const prevImage = () => {
    if (imageIndex > 0) setImageIndex(imageIndex - 1);
  };
  const nextImage = () => {
    if (imageIndex < images.length - 1) setImageIndex(imageIndex + 1);
  };

  const currentColor = colors[index];
  const currentImage = images[imageIndex];

  return(
    <View>
      <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
        <View style={styles.button}>
          <Button title="See color" onPress={() => nextColor()} />
        </View>
        <View style={{marginLeft:50}}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>{currentColor.name}</Text>
          <View
            style={{ backgroundColor: currentColor.value, width: 100, height: 100, marginTop: 10 }}
          />
          </View>
      </View>


      <View style={styles.carousel}>
        <Button
          title="<"
          onPress={prevImage}
          disabled={imageIndex === 0}
          color="#007AFF"
        />


        <Image
          source={currentImage.source}
          style={styles.carouselImage}
        />

        <Button
          title=">"
          onPress={nextImage}
          disabled={imageIndex === images.length - 1}
          color="#007AFF"
        />
      </View>

      <View style={{backgroundColor:'wheat', display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', marginTop:30}}>
        <Text>{String(h).padStart(2, "0")}:
        {String(m).padStart(2, "0")}:
        {String(s).padStart(2, "0")}</Text>
      </View>
      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressBar,
            { width: s % 2 === 0 ? '0%' : '100%' }
          ]}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  button:{
    marginTop: 20,
    width: 200,
    height: 50,
    backgroundColor: 'rgba(33, 150, 243, 1.00)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
   carousel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  carouselButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
  },
  disabledButton: {
    backgroundColor: '#aaa',
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  carouselImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
  },
  progressContainer: {
  width: 300,
  height: 10,
  backgroundColor: '#ddd',
  borderRadius: 5,
  marginTop: 10,
},
progressBar: {
  height: '100%',
  backgroundColor: '#007AFF',
},
});
