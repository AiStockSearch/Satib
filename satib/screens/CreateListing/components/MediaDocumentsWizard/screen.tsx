import { useCallback } from 'react';
import { Pressable,  View } from 'react-native';
import DraggableFlatList, { type RenderItemParams } from 'react-native-draggable-flatlist';
import { ScrollView } from 'react-native-gesture-handler';
import { DashedActionTile } from '@/components/Molecules/DashedActionTile';
import { MediaSourcePickerModal } from '@/components/Molecules/MediaSourcePickerModal';
import { Typography } from '@/components/Typography';
import type { LocalMediaItemId } from '@/features/listing-wizard';

import type {
  MediaDocumentsWizardPhotoGridItemVm,
  MediaDocumentsWizardViewProps,
} from './types';
import { PhotoTile } from './PhotoTile';
import { VideoRow } from './VideoRow';

export function MediaDocumentsWizardView(props: MediaDocumentsWizardViewProps) {
  const {
    styles,
    copy,
    isPicking,
    isVideoSectionVisible,
    isVideoAddEnabled,
    photoGridItems,
    videoListItems,
    sourceModal,
    onOpenSourceModal,
    onCloseSourceModal,
    onRemovePhotoAt,
    onReorderPhotos,
    onRemoveVideoAt,
    onPickPhotoCamera,
    onPickPhotoGallery,
    onPickVideoCamera,
    onPickVideoGallery,
  } = props;

  const renderPhotoTile = useCallback(
    (params: RenderItemParams<MediaDocumentsWizardPhotoGridItemVm>) => {
      const item = params.item;
      const drag = params.drag;
      const isActive = params.isActive;

      if (item.kind === 'add') {
        return (
          <DashedActionTile
            variant="grid"
            titleLines={copy.addPhotoTileTitleLines}
            titleStyle={styles.gridAddText}
            onPress={() => onOpenSourceModal('photo')}
            disabled={isPicking}
            containerStyle={styles.gridItem}
          />
        );
      }

      return (
        <PhotoTile
          styles={styles}
          item={item.tile}
          drag={drag}
          isActive={isActive}
          removeLabel={copy.removeLabel}
          coverBadgeLabel={copy.coverBadgeLabel}
          onRemoveAtIndex={onRemovePhotoAt}
        />
      );
    },
    [
      copy.addPhotoTileTitleLines,
      copy.coverBadgeLabel,
      copy.removeLabel,
      isPicking,
      onOpenSourceModal,
      onRemovePhotoAt,
      styles,
    ],
  );

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.root} testID="listing-wizard-step3-root">
          {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
          <Typography style={styles.hint}>{copy.hint}</Typography>

          <View>
            {photoGridItems.some((x) => x.kind === 'tile') ? (
              <View style={styles.gridWrap} testID="listing-wizard-step3-photos-grid">
                <DraggableFlatList
                  key="photo-grid-items"
                  data={photoGridItems}
                  keyExtractor={(x) => (x.kind === 'tile' ? x.tile.id : 'add-photo')}
                  renderItem={renderPhotoTile}
                  numColumns={3}
                  scrollEnabled={false}
                  onDragEnd={({ data }) => {
                    const ids: LocalMediaItemId[] = [];
                    data.forEach((x) => {
                      if (x.kind === 'tile') ids.push(x.tile.id);
                    });
                    onReorderPhotos(ids);
                  }}
                  contentContainerStyle={styles.gridContent}
                  activationDistance={10}
                  testID="listing-wizard-step3-photos-draggable"
                />
              </View>
            ) : (
              <Pressable
                style={styles.dashedCard}
                onPress={() => onOpenSourceModal('photo')}
                disabled={isPicking}
                accessibilityRole="button"
                accessibilityLabel={copy.photosPickLabel}
                testID="listing-wizard-step3-pick-photos"
              >
                <Typography weight="bold" style={styles.dashedTitle}>
                  {copy.photosPickLabel}
                </Typography>
                <Typography style={styles.dashedSub}>{copy.photosPickHint}</Typography>
              </Pressable>
            )}
          </View>

          {isVideoSectionVisible ? (
            <>
              <Typography weight="bold" style={styles.sectionTitle}>
                {copy.videoPickLabel}
              </Typography>

              <View>
                {videoListItems.some((x) => x.kind === 'row') ? (
                  <View style={[styles.videoList, styles.videoListCard]} testID="listing-wizard-step3-videos-list">
                    {videoListItems.map((item) => {
                      if (item.kind === 'add') {
                        if (!isVideoAddEnabled) return null;
                        return (
                          <DashedActionTile
                            key="add-video"
                            variant="grid"
                            titleLines={copy.addVideoTileTitleLines}
                            onPress={() => onOpenSourceModal('video')}
                            disabled={isPicking}
                            testID="listing-wizard-step3-add-video"
                            containerStyle={styles.gridItem}
                          />
                        );
                      }
                      return (
                        <VideoRow
                          key={item.row.id}
                          styles={styles}
                          row={item.row}
                          removeLabel={copy.removeLabel}
                          onRemoveAtIndex={onRemoveVideoAt}
                        />
                      );
                    })}
                  </View>
                ) : (
                  isVideoAddEnabled ? (
                    <Pressable
                      style={[styles.dashedCard, styles.dashedCardVideo]}
                      onPress={() => onOpenSourceModal('video')}
                      disabled={isPicking}
                      accessibilityRole="button"
                      accessibilityLabel={copy.videoPickLabel}
                      testID="listing-wizard-step3-pick-videos"
                    >
                      <Typography weight="bold" style={[styles.dashedTitle]}>
                        {copy.videoPickLabel}
                      </Typography>
                      <Typography style={styles.dashedSub}>{copy.videoPickHint}</Typography>
                      {isPicking ? <Typography style={styles.dashedSub}>{copy.compressingLabel}</Typography> : null}
                    </Pressable>
                  ) : null
                )}
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
      <MediaSourcePickerModal
        copy={copy}
        sourceModal={sourceModal}
        onClose={onCloseSourceModal}
        onPickPhotoCamera={onPickPhotoCamera}
        onPickPhotoGallery={onPickPhotoGallery}
        onPickVideoCamera={onPickVideoCamera}
        onPickVideoGallery={onPickVideoGallery}
        disabled={isPicking}
        testIDPrefix="listing-wizard-step3-source"
      />
    </>
  );
}

