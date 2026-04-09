import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, ImageBackground, Image, 
  TouchableOpacity, SafeAreaView, Dimensions, StatusBar, ScrollView, TextInput
} from 'react-native';

const { width, height } = Dimensions.get('window');

// --- ASSETS ---
const Icons = {
  Home: require('./assets/icons/HomeSolidIcon.png'),
  Search: require('./assets/icons/SearchIcon.png'),
  PlusButton: require('./assets/icons/ButtonShape.png'),
  Message: require('./assets/icons/MessageStrokeIcon.png'),
  Account: require('./assets/icons/AccountStrokeIcon.png'),
  Heart: require('./assets/icons/HeartIcon.png'), 
  Comment: require('./assets/icons/Union1.png'),
  Share: require('./assets/icons/Union2.png'),
  Disc: require('./assets/icons/Disc.png'),
  MusicNote: require('./assets/icons/MusicIcon.png'),
  Emoji: require('./assets/icons/EmojiIcon.png'),
  Check: require('./assets/icons/Vector2.png'),
  Close: require('./assets/icons/Vector2.png'), 
  
  BgForYou: require('./assets/icons/Background2.png'),
  BgFollowing: require('./assets/icons/Background.png'),
  Avas: {
    martini: require('./assets/icons/ava1.png'),
    max: require('./assets/icons/ava2.png'),
    zack: require('./assets/icons/ava3.png'),
    kiero: require('./assets/icons/ava4.png'),
    mis: require('./assets/icons/ava5.png'),
    karen: require('./assets/icons/ava7.png'),
    joshua: require('./assets/icons/ava1.png'),
  }
};

// Dữ liệu comment từ ảnh của bạn
const COMMENTS = [
  { id: '1', user: 'martini_rond', text: 'How neatly I write the date in my book', time: '22h', likes: '8098', ava: Icons.Avas.martini, replies: 4 },
  { id: '2', user: 'maxjacobson', text: 'Now that’s a skill very talented', time: '22h', likes: '8098', ava: Icons.Avas.max, replies: 1 },
  { id: '3', user: 'zackjohn', text: 'Doing this would make me so anxious', time: '22h', likes: '8098', ava: Icons.Avas.zack },
  { id: '4', user: 'kiero_d', text: 'Use that on r air forces to whiten them', time: '21h', likes: '8098', ava: Icons.Avas.kiero, replies: 9 },
  { id: '5', user: 'mis_potter', text: 'Sjpuld’ve used that on his forces 😅🤩', time: '13h', likes: '8098', ava: Icons.Avas.mis, replies: 4, verified: true },
  { id: '6', user: 'karennne', text: 'No prressure', time: '22h', likes: '8098', ava: Icons.Avas.karen, replies: 2 },
  { id: '7', user: 'joshua_l', text: 'My OCD couldn’t do it', time: '15h', likes: '8098', ava: Icons.Avas.joshua },
];

export default function App() {
  const [mainScreen, setMainScreen] = useState('Home'); 
  const [topTab, setTopTab] = useState('ForYou');

  // --- MÀN HÌNH CHÍNH VIDEO ---
  const renderVideoLayer = () => {
    const isForYou = topTab === 'ForYou';
    return (
      <ImageBackground source={isForYou ? Icons.BgForYou : Icons.BgFollowing} style={styles.fullScreen}>
        <SafeAreaView style={styles.overlay}>
          <View style={styles.topHeader}>
            <TouchableOpacity onPress={() => setTopTab('Following')}><Text style={[styles.topText, topTab === 'Following' && styles.activeText]}>Following</Text></TouchableOpacity>
            <View style={styles.verticalDivider} />
            <TouchableOpacity onPress={() => setTopTab('ForYou')}><Text style={[styles.topText, topTab === 'ForYou' && styles.activeText]}>For You</Text></TouchableOpacity>
          </View>
          <View style={styles.rightSidebar}>
            <SidebarItem icon={Icons.Heart} label="328.7K" />
            <SidebarItem icon={Icons.Comment} label="578" />
            <Image source={Icons.Disc} style={styles.discSpin} />
          </View>
        </SafeAreaView>
      </ImageBackground>
    );
  };

  // --- MÀN HÌNH COMMENT (BOTTOM SHEET LOOK) ---
  const renderComments = () => (
    <View style={styles.commentContainer}>
      {/* Nền mờ phía sau */}
      <TouchableOpacity style={styles.dimBackground} onPress={() => setMainScreen('Home')} />
      
      {/* Khung Comment trắng */}
      <View style={styles.commentSheet}>
        <View style={styles.sheetHeader}>
          <Text style={styles.commentCount}>579 comments</Text>
          <TouchableOpacity onPress={() => setMainScreen('Home')}>
            <Text style={styles.closeBtn}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.commentList} showsVerticalScrollIndicator={false}>
          {COMMENTS.map((item) => (
            <View key={item.id} style={styles.commentItem}>
              <Image source={item.ava} style={styles.avaSmall} />
              <View style={styles.commentContent}>
                <View style={styles.userRow}>
                  <Text style={styles.userName}>{item.user}</Text>
                  {item.verified && <Image source={Icons.Check} style={styles.verifiedIcon} />}
                </View>
                <Text style={styles.commentText}>{item.text} <Text style={styles.timeText}>{item.time}</Text></Text>
                {item.replies && (
                  <TouchableOpacity><Text style={styles.replyText}>View replies ({item.replies}) ⌵</Text></TouchableOpacity>
                )}
              </View>
              <View style={styles.likeSection}>
                <Image source={Icons.Heart} style={styles.heartSmall} />
                <Text style={styles.likeCount}>{item.likes}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Input Add Comment */}
        <View style={styles.inputBar}>
          <TextInput placeholder="Add comment..." placeholderTextColor="#888" style={styles.input} />
          <Image source={Icons.Account} style={styles.inputIcon} />
          <Image source={Icons.Emoji} style={styles.inputIcon} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {renderVideoLayer()}
      {mainScreen === 'Comments' && renderComments()}

      {/* BOTTOM NAV */}
      <View style={styles.bottomBar}>
        <BottomNavItem icon={Icons.Home} label="Home" active={mainScreen === 'Home'} onPress={() => setMainScreen('Home')} />
        <BottomNavItem icon={Icons.Search} label="Discover" />
        <TouchableOpacity style={styles.plusBtnMain}><Image source={Icons.PlusButton} style={styles.plusImg} /></TouchableOpacity>
        <BottomNavItem icon={Icons.Message} label="Inbox" active={mainScreen === 'Comments'} onPress={() => setMainScreen('Comments')} />
        <BottomNavItem icon={Icons.Account} label="Me" />
      </View>
    </View>
  );
}

// --- HELPERS ---
const SidebarItem = ({ icon, label }) => (
  <View style={styles.sideItem}><Image source={icon} style={styles.sideIcon} /><Text style={styles.sideLabel}>{label}</Text></View>
);
const BottomNavItem = ({ icon, label, active, onPress }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress}>
    <Image source={icon} style={[styles.navIcon, { opacity: active ? 1 : 0.6 }]} />
    <Text style={[styles.navLabel, { color: active ? 'white' : '#888' }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  fullScreen: { width, height: height - 85 },
  overlay: { flex: 1 },
  topHeader: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  topText: { color: 'white', fontSize: 17, opacity: 0.6, marginHorizontal: 15 },
  activeText: { opacity: 1, fontWeight: 'bold' },
  verticalDivider: { width: 1, height: 12, backgroundColor: 'white', opacity: 0.2, alignSelf: 'center' },
  rightSidebar: { position: 'absolute', right: 10, bottom: 40, alignItems: 'center' },
  sideItem: { alignItems: 'center', marginBottom: 20 },
  sideIcon: { width: 35, height: 35, tintColor: 'white' },
  sideLabel: { color: 'white', fontSize: 12, marginTop: 4 },
  discSpin: { width: 45, height: 45 },

  // Comment UI
  commentContainer: { ...StyleSheet.absoluteFillObject, zIndex: 100 },
  dimBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  commentSheet: { height: '70%', backgroundColor: 'white', borderTopLeftRadius: 15, borderTopRightRadius: 15, paddingBottom: 20 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 15, borderBottomWidth: 0.5, borderColor: '#eee' },
  commentCount: { fontWeight: 'bold', fontSize: 14 },
  closeBtn: { position: 'absolute', right: 15, fontSize: 20, color: '#333' },
  commentList: { flex: 1, paddingHorizontal: 15 },
  commentItem: { flexDirection: 'row', marginTop: 20 },
  avaSmall: { width: 35, height: 35, borderRadius: 17.5 },
  commentContent: { flex: 1, marginLeft: 12 },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  userName: { fontWeight: 'bold', color: '#555', fontSize: 13 },
  verifiedIcon: { width: 12, height: 12, marginLeft: 4, tintColor: '#20D5EC' },
  commentText: { fontSize: 14, color: '#111', marginTop: 2, lineHeight: 18 },
  timeText: { color: '#888', fontWeight: 'normal' },
  replyText: { color: '#888', fontWeight: 'bold', marginTop: 8, fontSize: 13 },
  likeSection: { alignItems: 'center', marginLeft: 10 },
  heartSmall: { width: 18, height: 18, tintColor: '#ccc' },
  likeCount: { color: '#888', fontSize: 11, marginTop: 2 },

  // Input Bar
  inputBar: { flexDirection: 'row', alignItems: 'center', padding: 10, borderTopWidth: 0.5, borderColor: '#eee', backgroundColor: 'white' },
  input: { flex: 1, backgroundColor: '#f5f5f5', borderRadius: 20, paddingHorizontal: 15, height: 35, fontSize: 14 },
  inputIcon: { width: 24, height: 24, marginLeft: 15, tintColor: '#333' },

  // Bottom Nav
  bottomBar: { height: 85, flexDirection: 'row', backgroundColor: 'black', paddingBottom: 25 },
  navItem: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  navIcon: { width: 26, height: 26 },
  navLabel: { fontSize: 10, marginTop: 4 },
  plusBtnMain: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  plusImg: { width: 45, height: 32 }
});